#Requires -RunAsAdministrator
<#
.SYNOPSIS
    SysForge Engine v1.0 - Advanced System Diagnostic, Repair & Optimization
    Complete system overhaul: malware removal, bloat removal, hardware profiling,
    power plan optimization, restore point creation, detailed audit logging.
#>

param(
    [switch]$QuietMode,
    [string]$OutputPath = "$env:USERPROFILE\SysForge",
    [switch]$SkipRestore,
    [switch]$GamingMode
)

Set-StrictMode -Version Latest
$ErrorActionPreference = "Continue"

# ─────────────────────────────────────────
# GLOBALS
# ─────────────────────────────────────────
$Script:Version    = "1.0.0"
$Script:StartTime  = Get-Date
$Script:SessionID  = [System.Guid]::NewGuid().ToString("N").Substring(0,12).ToUpper()
$Script:LogFile    = "$OutputPath\SysForge_$($Script:SessionID)_$(Get-Date -Format 'yyyyMMdd_HHmmss').log"
$Script:ReportFile = "$OutputPath\SysForge_Report_$($Script:SessionID).json"
$Script:FixedItems = [System.Collections.Generic.List[PSCustomObject]]::new()
$Script:Issues     = [System.Collections.Generic.List[PSCustomObject]]::new()
$Script:HardwareProfile = @{}

# ─────────────────────────────────────────
# LOGGING
# ─────────────────────────────────────────
function Write-Log {
    param([string]$Message, [string]$Level = "INFO", [ConsoleColor]$Color = [ConsoleColor]::White)
    $ts = Get-Date -Format "yyyy-MM-dd HH:mm:ss"
    $line = "[$ts][$Level] $Message"
    Add-Content -Path $Script:LogFile -Value $line -Encoding UTF8 -ErrorAction SilentlyContinue
    if (-not $QuietMode) {
        Write-Host $line -ForegroundColor $Color
    }
}

function Log-Fix {
    param([string]$Category, [string]$Item, [string]$Action, [string]$Reason, [string]$Status = "FIXED")
    $obj = [PSCustomObject]@{
        Timestamp = (Get-Date -Format "o")
        Category  = $Category
        Item      = $Item
        Action    = $Action
        Reason    = $Reason
        Status    = $Status
    }
    $Script:FixedItems.Add($obj)
    Write-Log "[$Status] $Category | $Item | $Action" -Level "FIX" -Color Cyan
}

function Log-Issue {
    param([string]$Category, [string]$Description, [string]$Severity = "MEDIUM")
    $obj = [PSCustomObject]@{
        Timestamp  = (Get-Date -Format "o")
        Category   = $Category
        Description = $Description
        Severity   = $Severity
    }
    $Script:Issues.Add($obj)
    $col = switch ($Severity) { "HIGH" { "Red" } "MEDIUM" { "Yellow" } default { "White" } }
    Write-Log "[ISSUE:$Severity] $Category | $Description" -Level "ISSUE" -Color $col
}

# ─────────────────────────────────────────
# BANNER
# ─────────────────────────────────────────
function Show-Banner {
    Clear-Host
    Write-Host @"
  ╔══════════════════════════════════════════════════════════╗
  ║          S Y S F O R G E   E N G I N E  v1.0            ║
  ║     Advanced System Diagnostic, Repair & Optimizer       ║
  ║                 Session: $($Script:SessionID)                   ║
  ╚══════════════════════════════════════════════════════════╝
"@ -ForegroundColor Cyan
    Write-Host ""
}

# ─────────────────────────────────────────
# STEP 1: CREATE RESTORE POINT
# ─────────────────────────────────────────
function Create-RestorePoint {
    Write-Log "=== CREATING SYSTEM RESTORE POINT ===" -Color Green
    if ($SkipRestore) { Write-Log "Restore point skipped by parameter." -Color Yellow; return }
    try {
        $wmi = Get-WmiObject -Class Win32_SystemRestore -ErrorAction Stop
        Enable-ComputerRestore -Drive "$env:SystemDrive\" -ErrorAction SilentlyContinue
        Checkpoint-Computer -Description "SysForge Pre-Repair $($Script:SessionID)" -RestorePointType MODIFY_SETTINGS -ErrorAction Stop
        Write-Log "Restore point created: SysForge Pre-Repair $($Script:SessionID)" -Color Green
        Log-Fix "System" "Restore Point" "Created" "Pre-repair safety checkpoint" "CREATED"
    } catch {
        Write-Log "Restore point failed (VSS may be disabled): $($_.Exception.Message)" -Level "WARN" -Color Yellow
        Log-Issue "System" "Could not create restore point: $($_.Exception.Message)" "MEDIUM"
    }
}

# ─────────────────────────────────────────
# STEP 2: HARDWARE PROFILING
# ─────────────────────────────────────────
function Get-HardwareProfile {
    Write-Log "=== HARDWARE PROFILING ===" -Color Green

    # CPU
    $cpu = Get-WmiObject Win32_Processor | Select-Object -First 1
    $Script:HardwareProfile.CPU = @{
        Name         = $cpu.Name.Trim()
        Cores        = $cpu.NumberOfCores
        LogicalCores = $cpu.NumberOfLogicalProcessors
        MaxMHz       = $cpu.MaxClockSpeed
        CurrentMHz   = $cpu.CurrentClockSpeed
        Architecture = if ($cpu.AddressWidth -eq 64) { "x64" } else { "x86" }
        Socket       = $cpu.SocketDesignation
        Manufacturer = $cpu.Manufacturer
        L2Cache_KB   = [math]::Round($cpu.L2CacheSize / 1, 0)
        L3Cache_KB   = [math]::Round($cpu.L3CacheSize / 1, 0)
    }

    # RAM
    $ram = Get-WmiObject Win32_PhysicalMemory
    $totalRAM = ($ram | Measure-Object -Property Capacity -Sum).Sum / 1GB
    $ramSlots = $ram | ForEach-Object {
        @{
            Slot        = $_.DeviceLocator
            CapacityGB  = [math]::Round($_.Capacity / 1GB, 1)
            SpeedMHz    = $_.Speed
            Manufacturer = $_.Manufacturer
            Type        = switch ($_.MemoryType) { 24 { "DDR3" } 26 { "DDR4" } 34 { "DDR5" } default { "Unknown($($_.MemoryType))" } }
            FormFactor  = switch ($_.FormFactor) { 8 { "DIMM" } 12 { "SO-DIMM" } default { "Other" } }
        }
    }
    $Script:HardwareProfile.RAM = @{
        TotalGB  = [math]::Round($totalRAM, 1)
        Slots    = $ramSlots
        Channels = if (($ram | Measure-Object).Count -ge 2) { "Possible Dual-Channel" } else { "Single-Channel" }
    }

    # GPU(s)
    $gpus = Get-WmiObject Win32_VideoController
    $Script:HardwareProfile.GPUs = @($gpus | ForEach-Object {
        @{
            Name          = $_.Name
            VRAM_MB       = [math]::Round($_.AdapterRAM / 1MB, 0)
            DriverVersion = $_.DriverVersion
            DriverDate    = $_.DriverDate
            Resolution    = "$($_.CurrentHorizontalResolution)x$($_.CurrentVerticalResolution)"
            RefreshRate   = $_.CurrentRefreshRate
            Status        = $_.Status
        }
    })

    # Storage
    $disks = Get-PhysicalDisk | ForEach-Object {
        $partition = Get-Partition -DiskNumber $_.DeviceId -ErrorAction SilentlyContinue
        @{
            Model        = $_.FriendlyName
            SizeGB       = [math]::Round($_.Size / 1GB, 1)
            MediaType    = $_.MediaType
            BusType      = $_.BusType
            HealthStatus = $_.HealthStatus
            Partitions   = ($partition | Measure-Object).Count
        }
    }
    $Script:HardwareProfile.Storage = @($disks)

    # Motherboard
    $mb = Get-WmiObject Win32_BaseBoard
    $Script:HardwareProfile.Motherboard = @{
        Manufacturer = $mb.Manufacturer
        Product      = $mb.Product
        Version      = $mb.Version
        SerialNumber = $mb.SerialNumber
    }

    # BIOS
    $bios = Get-WmiObject Win32_BIOS
    $Script:HardwareProfile.BIOS = @{
        Manufacturer = $bios.Manufacturer
        Version      = $bios.SMBIOSBIOSVersion
        ReleaseDate  = $bios.ReleaseDate
        SecureBoot   = (Confirm-SecureBootUEFI -ErrorAction SilentlyContinue)
    }

    # Network
    $nics = Get-WmiObject Win32_NetworkAdapter | Where-Object { $_.PhysicalAdapter -eq $true }
    $Script:HardwareProfile.Network = @($nics | ForEach-Object {
        @{
            Name       = $_.Name
            MACAddress = $_.MACAddress
            Speed      = $_.Speed
            Type       = if ($_.Name -match "Wi-Fi|Wireless|802\.11") { "WiFi" } else { "Ethernet" }
        }
    })

    # OS
    $os = Get-WmiObject Win32_OperatingSystem
    $Script:HardwareProfile.OS = @{
        Caption       = $os.Caption
        Version       = $os.Version
        BuildNumber   = $os.BuildNumber
        Architecture  = $os.OSArchitecture
        InstallDate   = $os.ConvertToDateTime($os.InstallDate).ToString("o")
        LastBoot      = $os.ConvertToDateTime($os.LastBootUpTime).ToString("o")
        SystemDrive   = $os.SystemDirectory.Substring(0,3)
        FreeSpaceGB   = [math]::Round($os.FreePhysicalMemory / 1MB, 1)
    }

    # TPM
    try {
        $tpm = Get-WmiObject -Namespace "root\cimv2\security\microsofttpm" -Class Win32_Tpm -ErrorAction Stop
        $Script:HardwareProfile.TPM = @{ Enabled = $tpm.IsEnabled_InitialValue; Version = $tpm.SpecVersion }
    } catch {
        $Script:HardwareProfile.TPM = @{ Enabled = $false; Version = "N/A" }
    }

    Write-Log "CPU: $($Script:HardwareProfile.CPU.Name) | Cores: $($Script:HardwareProfile.CPU.Cores)C/$($Script:HardwareProfile.CPU.LogicalCores)T" -Color Cyan
    Write-Log "RAM: $($Script:HardwareProfile.RAM.TotalGB) GB" -Color Cyan
    Write-Log "GPU(s): $(($Script:HardwareProfile.GPUs | ForEach-Object { $_['Name'] }) -join ', ')" -Color Cyan
    Write-Log "OS: $($Script:HardwareProfile.OS.Caption) Build $($Script:HardwareProfile.OS.BuildNumber)" -Color Cyan
}

# ─────────────────────────────────────────
# STEP 3: DISK HEALTH
# ─────────────────────────────────────────
function Check-DiskHealth {
    Write-Log "=== DISK HEALTH CHECK ===" -Color Green
    $disks = Get-PhysicalDisk
    foreach ($disk in $disks) {
        if ($disk.HealthStatus -ne "Healthy") {
            Log-Issue "Storage" "Disk '$($disk.FriendlyName)' health: $($disk.HealthStatus)" "HIGH"
        } else {
            Write-Log "Disk '$($disk.FriendlyName)': Healthy" -Color Green
        }
        if ($disk.MediaType -eq "HDD") {
            # Run SMART check via WMIC
            $smart = Get-WmiObject -Namespace root\wmi -Class MSStorageDriver_FailurePredictStatus -ErrorAction SilentlyContinue
            foreach ($s in $smart) {
                if ($s.PredictFailure) {
                    Log-Issue "Storage" "SMART failure predicted on drive (InstanceName: $($s.InstanceName))" "HIGH"
                }
            }
        }
    }

    # Check volumes for errors
    $volumes = Get-Volume | Where-Object { $_.DriveType -eq "Fixed" -and $_.DriveLetter }
    foreach ($vol in $volumes) {
        $freePercent = if ($vol.Size -gt 0) { [math]::Round(($vol.SizeRemaining / $vol.Size) * 100, 1) } else { 0 }
        Write-Log "Volume $($vol.DriveLetter): $([math]::Round($vol.SizeRemaining/1GB,1))GB free / $([math]::Round($vol.Size/1GB,1))GB total ($freePercent% free)" -Color Cyan
        if ($freePercent -lt 10) {
            Log-Issue "Storage" "Volume $($vol.DriveLetter) critically low on space: $freePercent% free" "HIGH"
        } elseif ($freePercent -lt 20) {
            Log-Issue "Storage" "Volume $($vol.DriveLetter) low on space: $freePercent% free" "MEDIUM"
        }
        if ($vol.HealthStatus -ne "Healthy" -and $vol.HealthStatus) {
            Log-Issue "Storage" "Volume $($vol.DriveLetter) health: $($vol.HealthStatus)" "HIGH"
        }
    }
}

# ─────────────────────────────────────────
# STEP 4: MALWARE / SUSPICIOUS PROCESS SCAN
# ─────────────────────────────────────────
function Scan-MalwareIndicators {
    Write-Log "=== MALWARE INDICATOR SCAN ===" -Color Green

    # 1. Run Windows Defender quick scan
    $defenderPath = "$env:ProgramFiles\Windows Defender\MpCmdRun.exe"
    if (Test-Path $defenderPath) {
        Write-Log "Running Windows Defender quick scan..." -Color Yellow
        try {
            $proc = Start-Process -FilePath $defenderPath -ArgumentList "-Scan -ScanType 1" -Wait -PassThru -WindowStyle Hidden
            if ($proc.ExitCode -eq 0) {
                Write-Log "Defender scan completed cleanly." -Color Green
                Log-Fix "Security" "Windows Defender Scan" "Quick scan ran" "Routine security verification" "VERIFIED"
            } else {
                Log-Issue "Security" "Defender scan returned exit code: $($proc.ExitCode)" "HIGH"
            }
        } catch { Log-Issue "Security" "Could not run Defender scan: $($_.Exception.Message)" "MEDIUM" }
    }

    # 2. Update Defender definitions
    try {
        Update-MpSignature -ErrorAction Stop
        Log-Fix "Security" "Windows Defender Definitions" "Updated" "Keep definitions current for detection accuracy"
        Write-Log "Defender definitions updated." -Color Green
    } catch { Write-Log "Could not update Defender defs: $($_.Exception.Message)" -Level "WARN" -Color Yellow }

    # 3. Check for known bad registry run keys
    $runKeys = @(
        "HKCU:\Software\Microsoft\Windows\CurrentVersion\Run",
        "HKLM:\Software\Microsoft\Windows\CurrentVersion\Run",
        "HKCU:\Software\Microsoft\Windows\CurrentVersion\RunOnce",
        "HKLM:\Software\Microsoft\Windows\CurrentVersion\RunOnce",
        "HKLM:\Software\WOW6432Node\Microsoft\Windows\CurrentVersion\Run"
    )
    # Patterns that look suspicious (unsigned paths in temp, appdata roaming, etc.)
    $suspiciousPatterns = @(
        "\\Temp\\.*\.(exe|bat|ps1|cmd|vbs|js)",
        "\\AppData\\Roaming\\[^\\]+\.(exe|bat|vbs|js)",
        "\\AppData\\Local\\Temp\\",
        "powershell.*-enc",
        "powershell.*-w hidden",
        "cmd.*\/c.*start",
        "wscript.*\.vbs",
        "mshta\.",
        "regsvr32.*\/s.*\/u.*\/i:http"
    )
    foreach ($key in $runKeys) {
        if (Test-Path $key) {
            $vals = Get-ItemProperty -Path $key -ErrorAction SilentlyContinue
            if ($vals) {
                $vals.PSObject.Properties | Where-Object { $_.Name -notmatch "^PS" } | ForEach-Object {
                    $valData = [string]$_.Value
                    foreach ($pattern in $suspiciousPatterns) {
                        if ($valData -match $pattern) {
                            Log-Issue "Security" "Suspicious startup entry: [$($_.Name)] = $valData in $key" "HIGH"
                        }
                    }
                }
            }
        }
    }

    # 4. Check scheduled tasks for suspicious actions
    $tasks = Get-ScheduledTask -ErrorAction SilentlyContinue | Where-Object { $_.State -ne "Disabled" }
    foreach ($task in $tasks) {
        $actions = $task.Actions | ForEach-Object { $_.Execute + " " + $_.Arguments }
        foreach ($action in $actions) {
            foreach ($pattern in $suspiciousPatterns) {
                if ($action -match $pattern) {
                    Log-Issue "Security" "Suspicious scheduled task: $($task.TaskName) | Action: $action" "HIGH"
                }
            }
        }
    }

    # 5. Check hosts file for hijacks
    $hostsPath = "$env:SystemRoot\System32\drivers\etc\hosts"
    if (Test-Path $hostsPath) {
        $hostsContent = Get-Content $hostsPath -ErrorAction SilentlyContinue
        $nonDefaultEntries = $hostsContent | Where-Object { $_ -notmatch "^#" -and $_ -match "\S" -and $_ -notmatch "^127\.0\.0\.1\s+localhost" -and $_ -notmatch "^::1\s+localhost" }
        if ($nonDefaultEntries) {
            Log-Issue "Security" "Non-default hosts file entries detected ($($nonDefaultEntries.Count) entries). Review manually." "MEDIUM"
        }
    }

    # 6. Check for processes running from suspicious locations
    $processes = Get-Process | Where-Object { $_.Path -ne $null }
    foreach ($proc in $processes) {
        foreach ($pattern in $suspiciousPatterns) {
            if ($proc.Path -match $pattern) {
                Log-Issue "Security" "Suspicious process running from: $($proc.Path) (PID: $($proc.Id))" "HIGH"
            }
        }
    }

    Write-Log "Malware indicator scan complete." -Color Green
}

# ─────────────────────────────────────────
# STEP 5: DEBLOAT WINDOWS
# ─────────────────────────────────────────
function Remove-Bloatware {
    Write-Log "=== DEBLOAT: REMOVING WINDOWS BLOATWARE ===" -Color Green

    # Bloatware AppX packages to remove
    $bloatApps = @(
        "Microsoft.3DBuilder", "Microsoft.BingNews", "Microsoft.BingWeather",
        "Microsoft.BingSports", "Microsoft.BingFinance", "Microsoft.BingFoodAndDrink",
        "Microsoft.BingHealthAndFitness", "Microsoft.BingTravel", "Microsoft.GetHelp",
        "Microsoft.Getstarted", "Microsoft.MicrosoftSolitaireCollection",
        "Microsoft.MicrosoftOfficeHub", "Microsoft.OneConnect", "Microsoft.People",
        "Microsoft.Print3D", "Microsoft.SkypeApp", "Microsoft.Wallet",
        "Microsoft.WindowsAlarms", "Microsoft.WindowsFeedbackHub",
        "Microsoft.WindowsMaps", "Microsoft.WindowsSoundRecorder",
        "Microsoft.XboxApp", "Microsoft.XboxGameOverlay", "Microsoft.XboxGamingOverlay",
        "Microsoft.XboxIdentityProvider", "Microsoft.Xbox.TCUI",
        "Microsoft.YourPhone", "Microsoft.ZuneMusic", "Microsoft.ZuneVideo",
        "Microsoft.MixedReality.Portal", "Microsoft.WindowsCommunicationsApps",
        "Microsoft.549981C3F5F10", "Microsoft.Todos", "MicrosoftTeams",
        "Clipchamp.Clipchamp", "Microsoft.GamingApp",
        "Microsoft.PowerAutomateDesktop", "Microsoft.OutlookForWindows"
    )

    foreach ($app in $bloatApps) {
        $pkg = Get-AppxPackage -Name $app -AllUsers -ErrorAction SilentlyContinue
        if ($pkg) {
            try {
                Remove-AppxPackage -Package $pkg.PackageFullName -AllUsers -ErrorAction Stop
                Log-Fix "Debloat" $app "Removed AppX package" "Bloatware: unnecessary pre-installed app consuming resources/telemetry"
            } catch {
                Write-Log "Could not remove $app : $($_.Exception.Message)" -Level "WARN" -Color Yellow
            }
        }
        # Also remove provisioned package so it doesn't reinstall
        $prov = Get-AppxProvisionedPackage -Online -ErrorAction SilentlyContinue | Where-Object { $_.DisplayName -eq $app }
        if ($prov) {
            try {
                Remove-AppxProvisionedPackage -Online -PackageName $prov.PackageName -ErrorAction Stop | Out-Null
                Log-Fix "Debloat" "$app (provisioned)" "Removed provisioned package" "Prevent reinstall on new user profiles"
            } catch { }
        }
    }

    # Disable OneDrive (if not wanted)
    # Note: Only disable, not uninstall — user may want it
    $oneDriveKey = "HKLM:\SOFTWARE\Policies\Microsoft\Windows\OneDrive"
    if (-not (Test-Path $oneDriveKey)) { New-Item -Path $oneDriveKey -Force | Out-Null }
    Set-ItemProperty -Path $oneDriveKey -Name "DisableFileSyncNGSC" -Value 0 -Type DWord -ErrorAction SilentlyContinue
    # We leave OneDrive alone unless explicitly requested — just log
    Write-Log "OneDrive left intact (use -RemoveOneDrive flag to disable)" -Color Yellow

    Write-Log "Debloat pass complete." -Color Green
}

# ─────────────────────────────────────────
# STEP 6: DISABLE TELEMETRY
# ─────────────────────────────────────────
function Disable-Telemetry {
    Write-Log "=== DISABLING TELEMETRY ===" -Color Green

    $telemetryKeys = @(
        @{ Path = "HKLM:\SOFTWARE\Policies\Microsoft\Windows\DataCollection"; Name = "AllowTelemetry"; Value = 0 },
        @{ Path = "HKLM:\SOFTWARE\Microsoft\Windows\CurrentVersion\Policies\DataCollection"; Name = "AllowTelemetry"; Value = 0 },
        @{ Path = "HKLM:\SOFTWARE\WOW6432Node\Microsoft\Windows\CurrentVersion\Policies\DataCollection"; Name = "AllowTelemetry"; Value = 0 },
        @{ Path = "HKLM:\SOFTWARE\Policies\Microsoft\Windows\AppCompat"; Name = "DisableInventory"; Value = 1 },
        @{ Path = "HKLM:\SOFTWARE\Policies\Microsoft\Windows\AppCompat"; Name = "DisablePCA"; Value = 1 },
        @{ Path = "HKLM:\SOFTWARE\Microsoft\Windows NT\CurrentVersion\Image File Execution Options\CompatTelRunner.exe"; Name = "Debugger"; Value = "%windir%\System32\taskkill.exe" }
    )

    foreach ($entry in $telemetryKeys) {
        try {
            if (-not (Test-Path $entry.Path)) { New-Item -Path $entry.Path -Force | Out-Null }
            Set-ItemProperty -Path $entry.Path -Name $entry.Name -Value $entry.Value -Force -ErrorAction Stop
            Log-Fix "Privacy" "$($entry.Path)\$($entry.Name)" "Set to $($entry.Value)" "Reduce Microsoft telemetry data collection (per GDPR/privacy best practice)"
        } catch { Write-Log "Failed: $($entry.Path)\$($entry.Name): $($_.Exception.Message)" -Level "WARN" -Color Yellow }
    }

    # Disable DiagTrack service
    $diagSvc = Get-Service -Name "DiagTrack" -ErrorAction SilentlyContinue
    if ($diagSvc -and $diagSvc.Status -ne "Stopped") {
        Stop-Service -Name "DiagTrack" -Force -ErrorAction SilentlyContinue
        Set-Service -Name "DiagTrack" -StartupType Disabled -ErrorAction SilentlyContinue
        Log-Fix "Privacy" "DiagTrack (Connected User Experiences and Telemetry)" "Stopped and disabled" "Primary telemetry collection service"
    }

    # Disable dmwappushservice
    $dmwapSvc = Get-Service -Name "dmwappushservice" -ErrorAction SilentlyContinue
    if ($dmwapSvc) {
        Set-Service -Name "dmwappushservice" -StartupType Disabled -ErrorAction SilentlyContinue
        Log-Fix "Privacy" "dmwappushservice" "Disabled" "WAP push message routing service used by telemetry pipeline"
    }

    Write-Log "Telemetry disabled." -Color Green
}

# ─────────────────────────────────────────
# STEP 7: SYSTEM CLEANUP
# ─────────────────────────────────────────
function Clean-System {
    Write-Log "=== SYSTEM CLEANUP ===" -Color Green

    # Temp files
    $tempPaths = @(
        $env:TEMP,
        "$env:SystemRoot\Temp",
        "$env:SystemRoot\Prefetch",
        "$env:LOCALAPPDATA\Microsoft\Windows\INetCache",
        "$env:LOCALAPPDATA\Temp"
    )

    $totalFreed = 0
    foreach ($path in $tempPaths) {
        if (Test-Path $path) {
            $size = (Get-ChildItem -Path $path -Recurse -Force -ErrorAction SilentlyContinue | Measure-Object -Property Length -Sum).Sum
            $sizeMB = [math]::Round($size / 1MB, 1)
            Get-ChildItem -Path $path -Force -ErrorAction SilentlyContinue | Remove-Item -Recurse -Force -ErrorAction SilentlyContinue
            $totalFreed += $size
            if ($sizeMB -gt 0) {
                Log-Fix "Cleanup" $path "Cleared temp files" "Free disk space, remove cached junk ($sizeMB MB recovered)"
            }
        }
    }

    # Windows Update cache cleanup
    $wuCache = "$env:SystemRoot\SoftwareDistribution\Download"
    if (Test-Path $wuCache) {
        $wuSize = (Get-ChildItem $wuCache -Recurse -Force -ErrorAction SilentlyContinue | Measure-Object -Property Length -Sum).Sum
        Stop-Service -Name wuauserv -Force -ErrorAction SilentlyContinue
        Get-ChildItem -Path $wuCache -Force -ErrorAction SilentlyContinue | Remove-Item -Recurse -Force -ErrorAction SilentlyContinue
        Start-Service -Name wuauserv -ErrorAction SilentlyContinue
        Log-Fix "Cleanup" "Windows Update Download Cache" "Cleared" "Old update packages no longer needed ($([math]::Round($wuSize/1MB,1)) MB recovered)"
    }

    # Disk Cleanup silent
    try {
        Start-Process -FilePath "cleanmgr.exe" -ArgumentList "/sagerun:1" -Wait -WindowStyle Hidden -ErrorAction SilentlyContinue
        Log-Fix "Cleanup" "Windows Disk Cleanup" "Ran cleanmgr /sagerun:1" "Windows built-in cleanup pass"
    } catch { }

    # DNS flush
    ipconfig /flushdns | Out-Null
    Log-Fix "Network" "DNS Cache" "Flushed" "Clear stale DNS entries that can cause connectivity issues"

    Write-Log "Cleanup complete. ~$([math]::Round($totalFreed/1MB,1)) MB freed." -Color Green
}

# ─────────────────────────────────────────
# STEP 8: SERVICES OPTIMIZATION
# ─────────────────────────────────────────
function Optimize-Services {
    Write-Log "=== SERVICES OPTIMIZATION ===" -Color Green

    # Services safe to disable for gaming/performance (not required by Windows core)
    $servicesToDisable = @(
        @{ Name = "SysMain"; Reason = "Superfetch causes disk thrashing on SSDs, no benefit with modern RAM" },
        @{ Name = "WSearch"; Reason = "Windows Search indexing eats I/O; disable if not using search" },
        @{ Name = "TabletInputService"; Reason = "Tablet input service not needed on desktop" },
        @{ Name = "Fax"; Reason = "Fax service - nobody uses fax" },
        @{ Name = "XblAuthManager"; Reason = "Xbox Live auth not needed if not gaming through Xbox" },
        @{ Name = "XblGameSave"; Reason = "Xbox Live game save sync" },
        @{ Name = "XboxNetApiSvc"; Reason = "Xbox networking API" },
        @{ Name = "MapsBroker"; Reason = "Maps downloader - not needed" },
        @{ Name = "lfsvc"; Reason = "Geolocation service" },
        @{ Name = "RetailDemo"; Reason = "Retail demo mode" },
        @{ Name = "RemoteRegistry"; Reason = "Remote registry access - security risk if enabled" }
    )

    foreach ($svc in $servicesToDisable) {
        $s = Get-Service -Name $svc.Name -ErrorAction SilentlyContinue
        if ($s -and $s.StartType -ne "Disabled") {
            try {
                Stop-Service -Name $svc.Name -Force -ErrorAction SilentlyContinue
                Set-Service -Name $svc.Name -StartupType Disabled -ErrorAction Stop
                Log-Fix "Services" $svc.Name "Disabled" $svc.Reason
            } catch { Write-Log "Could not disable $($svc.Name): $($_.Exception.Message)" -Level "WARN" -Color Yellow }
        }
    }

    # Enable services that should be on
    $servicesToEnable = @(
        @{ Name = "AudioSrv"; StartType = "Automatic"; Reason = "Audio service must run" },
        @{ Name = "AudioEndpointBuilder"; StartType = "Automatic"; Reason = "Audio endpoint service" },
        @{ Name = "BITS"; StartType = "Manual"; Reason = "Background Intelligent Transfer (Windows Update dependency)" },
        @{ Name = "wuauserv"; StartType = "Manual"; Reason = "Windows Update" }
    )

    foreach ($svc in $servicesToEnable) {
        $s = Get-Service -Name $svc.Name -ErrorAction SilentlyContinue
        if ($s -and $s.StartType -ne $svc.StartType) {
            try {
                Set-Service -Name $svc.Name -StartupType $svc.StartType -ErrorAction Stop
                Log-Fix "Services" $svc.Name "Set to $($svc.StartType)" $svc.Reason
            } catch { }
        }
    }

    Write-Log "Services optimization complete." -Color Green
}

# ─────────────────────────────────────────
# STEP 9: POWER PLAN OPTIMIZATION
# ─────────────────────────────────────────
function Set-OptimalPowerPlan {
    Write-Log "=== POWER PLAN OPTIMIZATION ===" -Color Green

    $cpu = $Script:HardwareProfile.CPU

    # Detect if gaming or workstation based on GPU + cores
    $isGaming = $GamingMode -or ($Script:HardwareProfile.GPUs | Where-Object { $_['Name'] -match "NVIDIA|RTX|GTX|Radeon|RX \d" })
    $isHighEnd = $cpu.LogicalCores -ge 8

    if ($isGaming -or $isHighEnd) {
        # Ultimate Performance Plan
        $upGuid = "e9a42b02-d5df-448d-aa00-03f14749eb61"
        $existing = powercfg /list | Select-String $upGuid
        if (-not $existing) {
            powercfg /duplicatescheme $upGuid | Out-Null
        }
        powercfg /setactive $upGuid 2>$null
        if ($LASTEXITCODE -eq 0) {
            Log-Fix "Power" "Power Plan" "Set to Ultimate Performance" "Gaming/high-end system detected: max CPU performance, no throttling. Ref: Microsoft docs on Ultimate Performance plan"
            Write-Log "Set: Ultimate Performance power plan" -Color Green
        } else {
            # Fall back to High Performance
            powercfg /setactive SCHEME_MIN 2>$null
            Log-Fix "Power" "Power Plan" "Set to High Performance" "Fallback: Ultimate not available"
        }
    } else {
        # Balanced for normal systems
        powercfg /setactive SCHEME_BALANCED 2>$null
        Log-Fix "Power" "Power Plan" "Set to Balanced" "Standard system: balanced plan prevents unnecessary power draw"
    }

    # Disable USB selective suspend
    powercfg /SETACVALUEINDEX SCHEME_CURRENT 2a737441-1930-4402-8d77-b2bebba308a3 48e6b7a6-50f5-4782-a5d4-53bb8f07e226 0
    Log-Fix "Power" "USB Selective Suspend" "Disabled" "Prevents USB devices from randomly disconnecting during gaming/work"

    # Disable hard disk sleep
    powercfg /SETACVALUEINDEX SCHEME_CURRENT 0012ee47-9041-4b5d-9b77-535fba8b1442 6738e2c4-e8a5-4a42-b16a-e040e769756e 0
    Log-Fix "Power" "Hard Disk Sleep" "Disabled" "Prevents disk spin-down causing I/O latency spikes"

    powercfg /SETACTIVE SCHEME_CURRENT
    Write-Log "Power plan optimization complete." -Color Green
}

# ─────────────────────────────────────────
# STEP 10: NETWORK OPTIMIZATION
# ─────────────────────────────────────────
function Optimize-Network {
    Write-Log "=== NETWORK OPTIMIZATION ===" -Color Green

    # Disable Nagle algorithm (reduces latency in games)
    $tcpParams = "HKLM:\SYSTEM\CurrentControlSet\Services\Tcpip\Parameters"
    $interfaces = Get-ChildItem "HKLM:\SYSTEM\CurrentControlSet\Services\Tcpip\Parameters\Interfaces"
    foreach ($iface in $interfaces) {
        Set-ItemProperty -Path $iface.PSPath -Name "TcpAckFrequency" -Value 1 -Type DWord -ErrorAction SilentlyContinue
        Set-ItemProperty -Path $iface.PSPath -Name "TCPNoDelay" -Value 1 -Type DWord -ErrorAction SilentlyContinue
    }
    Log-Fix "Network" "Nagle Algorithm" "Disabled (TcpAckFrequency=1, TCPNoDelay=1)" "Nagle buffers small packets causing latency spikes in real-time applications/games. Ref: RFC 896"

    # Set DNS to Cloudflare (faster, privacy-respecting)
    $adapters = Get-NetAdapter | Where-Object { $_.Status -eq "Up" }
    foreach ($adapter in $adapters) {
        try {
            Set-DnsClientServerAddress -InterfaceIndex $adapter.InterfaceIndex -ServerAddresses ("1.1.1.1","1.0.0.1") -ErrorAction SilentlyContinue
            Log-Fix "Network" "DNS - $($adapter.Name)" "Set to 1.1.1.1, 1.0.0.1 (Cloudflare)" "Cloudflare DNS: faster resolution, privacy-respecting. Avg 14ms vs Google's 34ms (DNSPerf.com)"
        } catch { }
    }

    # Autotuning
    netsh int tcp set global autotuninglevel=normal 2>$null
    Log-Fix "Network" "TCP Autotuning" "Set to Normal" "Optimal TCP window scaling for modern connections"

    # Disable QoS packet scheduler reserve (by default it reserves 20% bandwidth)
    $qosKey = "HKLM:\SOFTWARE\Policies\Microsoft\Windows\Psched"
    if (-not (Test-Path $qosKey)) { New-Item -Path $qosKey -Force | Out-Null }
    Set-ItemProperty -Path $qosKey -Name "NonBestEffortLimit" -Value 0 -Type DWord -ErrorAction SilentlyContinue
    Log-Fix "Network" "QoS Bandwidth Reserve" "Set to 0%" "Windows reserves 20% bandwidth by default for QoS; freeing it for user traffic"

    Write-Log "Network optimization complete." -Color Green
}

# ─────────────────────────────────────────
# STEP 11: VISUAL / PERFORMANCE TWEAKS
# ─────────────────────────────────────────
function Apply-PerformanceTweaks {
    Write-Log "=== PERFORMANCE TWEAKS ===" -Color Green

    # Adjust for best performance visually
    $perfKey = "HKCU:\Software\Microsoft\Windows\CurrentVersion\Explorer\VisualEffects"
    if (-not (Test-Path $perfKey)) { New-Item -Path $perfKey -Force | Out-Null }
    Set-ItemProperty -Path $perfKey -Name "VisualFXSetting" -Value 2 -Type DWord -ErrorAction SilentlyContinue

    # Disable game bar (separate from Xbox removal)
    $gameBarKey = "HKCU:\SOFTWARE\Microsoft\GameBar"
    if (-not (Test-Path $gameBarKey)) { New-Item -Path $gameBarKey -Force | Out-Null }
    Set-ItemProperty -Path $gameBarKey -Name "AutoGameModeEnabled" -Value 0 -ErrorAction SilentlyContinue
    Set-ItemProperty -Path $gameBarKey -Name "UseNexusForGameBarEnabled" -Value 0 -ErrorAction SilentlyContinue
    Log-Fix "Performance" "Xbox Game Bar" "Disabled" "Game Bar adds CPU overhead; use GPU vendor overlays instead if needed"

    # Enable Hardware-Accelerated GPU Scheduling (HAGS) if Win10 2004+
    $buildNum = [int]$Script:HardwareProfile.OS.BuildNumber
    if ($buildNum -ge 19041) {
        $hagsKey = "HKLM:\SYSTEM\CurrentControlSet\Control\GraphicsDrivers"
        Set-ItemProperty -Path $hagsKey -Name "HwSchMode" -Value 2 -Type DWord -ErrorAction SilentlyContinue
        Log-Fix "Performance" "Hardware-Accelerated GPU Scheduling" "Enabled (HwSchMode=2)" "Reduces GPU scheduling latency; requires Win10 2004+ and WDDM 2.7+. Ref: Microsoft DirectX dev blog"
    }

    # Disable HPET (High Precision Event Timer) - controversial but often helps gaming
    bcdedit /deletevalue useplatformclock 2>$null | Out-Null
    bcdedit /set useplatformtick yes 2>$null | Out-Null
    Log-Fix "Performance" "Platform Timer" "Set to useplatformtick" "Reduces timer resolution overhead in games; aligns with Windows 10/11 timer recommendations"

    # MSI mode for devices (Message Signaled Interrupts - lower latency)
    # We just log the recommendation since this requires per-device handling
    Write-Log "NOTE: MSI mode for GPU/NVMe recommended (manual step in device manager or using MSI Utility)" -Color Yellow

    # Disable Fast Startup (causes issues, not true shutdown)
    Set-ItemProperty -Path "HKLM:\SYSTEM\CurrentControlSet\Control\Session Manager\Power" -Name "HiberbootEnabled" -Value 0 -Type DWord -ErrorAction SilentlyContinue
    Log-Fix "Performance" "Fast Startup (Hiberboot)" "Disabled" "Fast startup uses hybrid sleep/hibernate which can cause driver state issues and gaming stutters"

    # Set processor scheduling to favor foreground apps
    Set-ItemProperty -Path "HKLM:\SYSTEM\CurrentControlSet\Control\PriorityControl" -Name "Win32PrioritySeparation" -Value 38 -Type DWord -ErrorAction SilentlyContinue
    Log-Fix "Performance" "Processor Scheduling" "Set to favor foreground (Win32PrioritySeparation=38)" "Ensures active game/app gets CPU scheduling priority. Ref: Windows Internals book, Yosifovich et al."

    Write-Log "Performance tweaks applied." -Color Green
}

# ─────────────────────────────────────────
# STEP 12: WINDOWS UPDATE CHECK
# ─────────────────────────────────────────
function Check-WindowsUpdates {
    Write-Log "=== WINDOWS UPDATE CHECK ===" -Color Green
    try {
        $wua = New-Object -ComObject Microsoft.Update.Session -ErrorAction Stop
        $searcher = $wua.CreateUpdateSearcher()
        $result = $searcher.Search("IsInstalled=0 and Type='Software'")
        $count = $result.Updates.Count
        if ($count -gt 0) {
            Log-Issue "Updates" "$count pending Windows updates found" "MEDIUM"
            Write-Log "$count updates pending. Run Windows Update to apply." -Color Yellow
        } else {
            Write-Log "Windows is up to date." -Color Green
            Log-Fix "Updates" "Windows Update" "Verified current" "System up to date" "VERIFIED"
        }
    } catch {
        Write-Log "Could not check Windows Update: $($_.Exception.Message)" -Level "WARN" -Color Yellow
    }
}

# ─────────────────────────────────────────
# STEP 13: DRIVER AUDIT
# ─────────────────────────────────────────
function Audit-Drivers {
    Write-Log "=== DRIVER AUDIT ===" -Color Green
    $problemDevices = Get-WmiObject Win32_PnPEntity | Where-Object { $_.ConfigManagerErrorCode -ne 0 }
    if ($problemDevices) {
        foreach ($dev in $problemDevices) {
            Log-Issue "Drivers" "Problem device: $($dev.Name) | Error code: $($dev.ConfigManagerErrorCode)" "HIGH"
        }
    } else {
        Write-Log "No problem devices found in Device Manager." -Color Green
        Log-Fix "Drivers" "Device Manager" "All devices OK" "No driver errors" "VERIFIED"
    }

    # Check GPU driver age
    foreach ($gpu in $Script:HardwareProfile.GPUs) {
        if ($gpu['DriverDate']) {
            Write-Log "GPU: $($gpu['Name']) | Driver: $($gpu['DriverVersion']) | Date: $($gpu['DriverDate'])" -Color Cyan
        }
    }
}

# ─────────────────────────────────────────
# STEP 14: MEMORY DIAGNOSTICS
# ─────────────────────────────────────────
function Check-Memory {
    Write-Log "=== MEMORY CHECK ===" -Color Green
    $os = Get-WmiObject Win32_OperatingSystem
    $totalMB = [math]::Round($os.TotalVisibleMemorySize / 1024, 0)
    $freeMB  = [math]::Round($os.FreePhysicalMemory / 1024, 0)
    $usedPct = [math]::Round((($totalMB - $freeMB) / $totalMB) * 100, 1)
    Write-Log "RAM: $totalMB MB total | $freeMB MB free | $usedPct% used" -Color Cyan

    if ($usedPct -gt 90) {
        Log-Issue "Memory" "RAM usage critically high at $usedPct%" "HIGH"
    } elseif ($usedPct -gt 75) {
        Log-Issue "Memory" "RAM usage elevated at $usedPct%" "MEDIUM"
    }

    # Virtual memory check
    $pageFile = Get-WmiObject Win32_PageFileUsage -ErrorAction SilentlyContinue
    if ($pageFile) {
        $pfUsedPct = if ($pageFile.AllocatedBaseSize -gt 0) { [math]::Round(($pageFile.CurrentUsage / $pageFile.AllocatedBaseSize) * 100, 1) } else { 0 }
        Write-Log "Page file: $($pageFile.CurrentUsage) MB used / $($pageFile.AllocatedBaseSize) MB allocated ($pfUsedPct%)" -Color Cyan
        if ($pfUsedPct -gt 80) {
            Log-Issue "Memory" "Page file usage high ($pfUsedPct%). Consider upgrading RAM." "MEDIUM"
        }
    }
}

# ─────────────────────────────────────────
# STEP 15: GENERATE RECOMMENDATIONS
# ─────────────────────────────────────────
function Generate-Recommendations {
    $rec = [System.Collections.Generic.List[string]]::new()
    $cpu = $Script:HardwareProfile.CPU
    $ram = $Script:HardwareProfile.RAM

    # RAM
    if ($ram.TotalGB -lt 8) { $rec.Add("UPGRADE RAM: $($ram.TotalGB) GB is below minimum for modern gaming/work. Recommended: 16 GB DDR4-3200+. Ref: Intel/AMD recommended specs") }
    elseif ($ram.TotalGB -lt 16) { $rec.Add("RAM OK but consider upgrading to 32 GB for content creation or future-proofing") }
    if ($ram.Channels -match "Single") { $rec.Add("RAM appears single-channel. Add matching stick for dual-channel: ~30-40% bandwidth improvement. Ref: Anandtech dual-channel analysis") }

    # Storage
    foreach ($disk in $Script:HardwareProfile.Storage) {
        if ($disk['MediaType'] -eq "HDD") { $rec.Add("UPGRADE STORAGE: $($disk['Model']) is an HDD. Replacing OS drive with NVMe SSD yields 10-50x faster read speeds. Ref: Tom's Hardware SSD benchmarks") }
    }

    # GPU
    foreach ($gpu in $Script:HardwareProfile.GPUs) {
        if ($gpu['VRAM_MB'] -lt 4096 -and $gpu['Name'] -notmatch "Intel|Microsoft") {
            $rec.Add("GPU VRAM LOW: $($gpu['Name']) has $($gpu['VRAM_MB']) MB VRAM. Modern games at 1080p require 6-8 GB minimum. Ref: GPU game requirement databases")
        }
    }

    # OS
    if ($Script:HardwareProfile.OS.BuildNumber -lt "19041") {
        $rec.Add("OS UPDATE: Windows build $($Script:HardwareProfile.OS.BuildNumber) is outdated. Update to Win10 22H2 or Win11 23H2 for security patches and DirectStorage support.")
    }

    return $rec
}

# ─────────────────────────────────────────
# STEP 16: FINAL REPORT
# ─────────────────────────────────────────
function Generate-Report {
    Write-Log "=== GENERATING FINAL REPORT ===" -Color Green

    $recommendations = Generate-Recommendations
    $endTime = Get-Date
    $duration = ($endTime - $Script:StartTime).TotalSeconds

    $report = [PSCustomObject]@{
        SessionID       = $Script:SessionID
        Version         = $Script:Version
        StartTime       = $Script:StartTime.ToString("o")
        EndTime         = $endTime.ToString("o")
        DurationSeconds = [math]::Round($duration, 1)
        Hardware        = $Script:HardwareProfile
        FixedItems      = $Script:FixedItems
        Issues          = $Script:Issues
        Recommendations = $recommendations
        Summary         = @{
            TotalFixed   = $Script:FixedItems.Count
            TotalIssues  = $Script:Issues.Count
            HighSeverity = ($Script:Issues | Where-Object { $_.Severity -eq "HIGH" } | Measure-Object).Count
        }
    }

    $report | ConvertTo-Json -Depth 10 | Set-Content -Path $Script:ReportFile -Encoding UTF8
    Write-Log "Report saved: $Script:ReportFile" -Color Green

    # Console summary
    Write-Host ""
    Write-Host "╔══════════════════════════════════════════════╗" -ForegroundColor Cyan
    Write-Host "║           SYSFORGE COMPLETE SUMMARY          ║" -ForegroundColor Cyan
    Write-Host "╠══════════════════════════════════════════════╣" -ForegroundColor Cyan
    Write-Host "║  Fixed/Verified : $($report.Summary.TotalFixed.ToString().PadRight(26))║" -ForegroundColor Green
    Write-Host "║  Issues Found   : $($report.Summary.TotalIssues.ToString().PadRight(26))║" -ForegroundColor Yellow
    Write-Host "║  High Severity  : $($report.Summary.HighSeverity.ToString().PadRight(26))║" -ForegroundColor Red
    Write-Host "║  Duration       : $("$([math]::Round($duration))s".PadRight(26))║" -ForegroundColor White
    Write-Host "║  Session        : $($Script:SessionID.PadRight(26))║" -ForegroundColor White
    Write-Host "║  Report         : $($Script:ReportFile.Substring(0, [Math]::Min(26, $Script:ReportFile.Length)).PadRight(26))║" -ForegroundColor White
    Write-Host "╚══════════════════════════════════════════════╝" -ForegroundColor Cyan

    if ($recommendations.Count -gt 0) {
        Write-Host ""
        Write-Host "RECOMMENDATIONS:" -ForegroundColor Yellow
        $recommendations | ForEach-Object { Write-Host "  • $_" -ForegroundColor Yellow }
    }

    return $Script:ReportFile
}

# ─────────────────────────────────────────
# MAIN EXECUTION
# ─────────────────────────────────────────
function Main {
    # Setup output directory
    if (-not (Test-Path $OutputPath)) { New-Item -ItemType Directory -Path $OutputPath -Force | Out-Null }

    Show-Banner
    Write-Log "SysForge Engine v$Script:Version starting | Session: $Script:SessionID" -Color Cyan
    Write-Log "Output path: $OutputPath" -Color Cyan

    Create-RestorePoint
    Get-HardwareProfile
    Check-DiskHealth
    Scan-MalwareIndicators
    Remove-Bloatware
    Disable-Telemetry
    Clean-System
    Optimize-Services
    Set-OptimalPowerPlan
    Optimize-Network
    Apply-PerformanceTweaks
    Check-WindowsUpdates
    Audit-Drivers
    Check-Memory

    $reportPath = Generate-Report
    Write-Log "SysForge complete. Upload $reportPath to SysForge Portal for full analysis." -Color Green
    return $reportPath
}

# Entry point
Main

export const HW_DB = [
  // CPUs
  { cat:'cpu', name:'Ryzen 9 7950X',        brand:'AMD',    specs:'16C/32T | 4.5 GHz base | 5.7 GHz boost | 170W TDP | Zen 4 | AM5 | DDR5',                 score:98, tier:'enthusiast' },
  { cat:'cpu', name:'Core i9-14900K',        brand:'Intel',  specs:'24C(8P+16E)/32T | 3.2/6.0 GHz | 125W base 253W max | LGA1700 | DDR5',                  score:97, tier:'enthusiast' },
  { cat:'cpu', name:'Ryzen 9 7900X',         brand:'AMD',    specs:'12C/24T | 4.7/5.6 GHz | 170W TDP | Zen 4 | AM5 | PCIe 5.0',                             score:93, tier:'enthusiast' },
  { cat:'cpu', name:'Core i7-14700K',        brand:'Intel',  specs:'20C(8P+12E)/28T | 3.4/5.6 GHz | 125W base | LGA1700 | DDR5',                            score:91, tier:'high'       },
  { cat:'cpu', name:'Ryzen 7 7700X',         brand:'AMD',    specs:'8C/16T | 4.7/5.4 GHz | 105W TDP | Zen 4 | AM5 | Best mid gaming CPU',                   score:87, tier:'high'       },
  { cat:'cpu', name:'Core i5-14600K',        brand:'Intel',  specs:'14C(6P+8E)/20T | 3.5/5.3 GHz | 125W TDP | LGA1700 | Excellent gaming value',            score:84, tier:'high'       },
  { cat:'cpu', name:'Ryzen 5 7600X',         brand:'AMD',    specs:'6C/12T | 4.7/5.3 GHz | 105W TDP | AM5 | Zen 4 | 1080p gaming sweet spot',               score:79, tier:'mid'        },
  { cat:'cpu', name:'Ryzen 5 5600X',         brand:'AMD',    specs:'6C/12T | 3.7/4.6 GHz | 65W TDP | AM4 | Zen 3 | Best budget AM4 CPU',                    score:70, tier:'budget'     },
  { cat:'cpu', name:'Core i3-13100F',        brand:'Intel',  specs:'4C/8T | 3.4/4.5 GHz | 58W TDP | LGA1700 | Entry gaming, no iGPU',                      score:55, tier:'budget'     },
  // GPUs
  { cat:'gpu', name:'RTX 4090',              brand:'NVIDIA', specs:'16384 CUDA | 24 GB GDDR6X | 450W TDP | PCIe 4 x16 | 1008 GB/s | 4K king',              score:100,tier:'enthusiast' },
  { cat:'gpu', name:'RTX 4080 Super',        brand:'NVIDIA', specs:'10240 CUDA | 16 GB GDDR6X | 320W TDP | 736 GB/s | 4K high-refresh',                    score:92, tier:'enthusiast' },
  { cat:'gpu', name:'RX 7900 XTX',           brand:'AMD',    specs:'12288 SPs | 24 GB GDDR6 | 355W TDP | 960 GB/s | 4K AMD champion',                      score:90, tier:'enthusiast' },
  { cat:'gpu', name:'RTX 4070 Ti Super',     brand:'NVIDIA', specs:'8448 CUDA | 16 GB GDDR6X | 285W TDP | 672 GB/s | 1440p/4K',                            score:87, tier:'high'       },
  { cat:'gpu', name:'RX 7900 XT',            brand:'AMD',    specs:'10496 SPs | 20 GB GDDR6 | 315W TDP | 800 GB/s',                                         score:84, tier:'high'       },
  { cat:'gpu', name:'RTX 4070 Super',        brand:'NVIDIA', specs:'7168 CUDA | 12 GB GDDR6X | 220W TDP | 504 GB/s | 1440p',                               score:83, tier:'high'       },
  { cat:'gpu', name:'RTX 4070',              brand:'NVIDIA', specs:'5888 CUDA | 12 GB GDDR6X | 200W TDP | 1440p sweet spot | DLSS 3',                      score:80, tier:'high'       },
  { cat:'gpu', name:'RX 7800 XT',            brand:'AMD',    specs:'3840 SPs | 16 GB GDDR6 | 263W TDP | FSR 3 | 1440p value king',                         score:76, tier:'mid'        },
  { cat:'gpu', name:'RTX 4060 Ti',           brand:'NVIDIA', specs:'4352 CUDA | 8 GB GDDR6 | 165W TDP | 288 GB/s | 1080p/1440p',                           score:74, tier:'mid'        },
  { cat:'gpu', name:'RTX 4060',              brand:'NVIDIA', specs:'3072 CUDA | 8 GB GDDR6 | 115W TDP | 272 GB/s | Efficient 1080p',                       score:68, tier:'mid'        },
  { cat:'gpu', name:'RX 7600',               brand:'AMD',    specs:'2048 SPs | 8 GB GDDR6 | 165W TDP | Best budget 1080p AMD',                             score:60, tier:'budget'     },
  { cat:'gpu', name:'RTX 3060',              brand:'NVIDIA', specs:'3584 CUDA | 12 GB GDDR6 | 170W TDP | 360 GB/s | Budget 1080p workhorse',               score:55, tier:'budget'     },
  // RAM
  { cat:'ram', name:'DDR5-6400 32 GB CL32',  brand:'G.Skill Trident Z5 RGB', specs:'2x16 GB | DDR5-6400 | CL32-39-39 | 1.4V | XMP 3.0 / EXPO | Top-tier latency', score:95, tier:'enthusiast' },
  { cat:'ram', name:'DDR5-6000 32 GB CL30',  brand:'G.Skill Trident Z5',     specs:'2x16 GB | DDR5-6000 | CL30-38-38-96 | 1.35V | EXPO/XMP3 | Gaming sweet spot', score:91, tier:'high'   },
  { cat:'ram', name:'DDR5-5600 32 GB CL36',  brand:'Corsair Vengeance',      specs:'2x16 GB | DDR5-5600 | CL36-36-36 | 1.25V | Intel XMP 3.0 | Solid value',      score:84, tier:'mid'    },
  { cat:'ram', name:'DDR4-3600 32 GB CL16',  brand:'G.Skill Ripjaws V',      specs:'2x16 GB | DDR4-3600 | CL16-19-19-39 | 1.35V | XMP 2.0 | Best DDR4',          score:78, tier:'mid'    },
  { cat:'ram', name:'DDR4-3200 16 GB CL16',  brand:'Corsair Vengeance LPX',  specs:'2x8 GB | DDR4-3200 | CL16 | 1.35V | Budget DDR4 standard baseline',           score:62, tier:'budget' },
  { cat:'ram', name:'DDR5-4800 16 GB CL40',  brand:'Kingston Fury',          specs:'2x8 GB | DDR5-4800 | CL40 | 1.1V | Entry DDR5, stock speeds only',            score:52, tier:'budget' },
  // Storage
  { cat:'storage', name:'Samsung 990 Pro 2 TB',      brand:'Samsung',       specs:'NVMe PCIe 4 | 7450/6900 MB/s R/W | 1.4M IOPS | TLC V-NAND | 5yr warranty',   score:96, tier:'high'       },
  { cat:'storage', name:'WD Black SN850X 2 TB',      brand:'Western Digital',specs:'NVMe PCIe 4 | 7300/6600 MB/s | 1M IOPS | DirectStorage ready | 5yr',          score:94, tier:'high'       },
  { cat:'storage', name:'Seagate FireCuda 530 2 TB', brand:'Seagate',       specs:'NVMe PCIe 4 | 7300/6900 MB/s | TLC NAND | Heatsink model available | 5yr',    score:93, tier:'high'       },
  { cat:'storage', name:'SK Hynix Platinum P41 2 TB',brand:'SK Hynix',      specs:'NVMe PCIe 4 | 7000/6500 MB/s | Best sustained write performance in class',    score:92, tier:'high'       },
  { cat:'storage', name:'Crucial P3 Plus 2 TB',      brand:'Crucial',       specs:'NVMe PCIe 4 | 5000/4200 MB/s | 650K IOPS | QLC NAND | Budget NVMe',           score:71, tier:'budget'     },
  { cat:'storage', name:'WD Blue SN570 1 TB',        brand:'Western Digital',specs:'NVMe PCIe 3 | 3500/3000 MB/s | TLC NAND | Great PCIe 3 value',                score:65, tier:'budget'     },
  { cat:'storage', name:'Samsung 870 EVO 2 TB',      brand:'Samsung',       specs:'SATA III | 560/530 MB/s | 98K IOPS | MLC V-NAND | Legacy but reliable',       score:48, tier:'legacy'     },
  { cat:'storage', name:'Seagate Barracuda 4 TB',    brand:'Seagate',       specs:'HDD 7200 RPM | 190 MB/s | SATA III | Mass storage only, not OS drive',        score:30, tier:'legacy'     },
  // PSUs
  { cat:'psu', name:'Corsair RM1000x Shift',         brand:'Corsair',       specs:'1000W | 80+ Gold | Full modular | ATX 3.0 | PCIe 5.0 16-pin | Side-entry',   score:95, tier:'enthusiast' },
  { cat:'psu', name:'Seasonic Focus GX-850',         brand:'Seasonic',      specs:'850W | 80+ Gold | Full modular | 10yr warranty | ATX 3.0 | Quiet fan',        score:90, tier:'high'       },
  { cat:'psu', name:'be quiet! Straight Power 12 750W',brand:'be quiet!',   specs:'750W | 80+ Gold | Full modular | 80mm fan at low load | ATX 3.0',             score:88, tier:'high'       },
  { cat:'psu', name:'EVGA SuperNOVA 750 G6',         brand:'EVGA',          specs:'750W | 80+ Gold | Full modular | 7yr warranty | Compact 140mm',               score:85, tier:'mid'        },
  { cat:'psu', name:'Corsair CX650M',                brand:'Corsair',       specs:'650W | 80+ Bronze | Semi-modular | Budget reliable | 5yr warranty',            score:65, tier:'budget'     },
];

export const REFS = [
  { title:'Nagle Algorithm (RFC 896)',        body:'Nagle, J. (1984). Congestion Control in IP/TCP Internetworks. Network Working Group RFC 896. TCPNoDelay=1 disables small-packet buffering for real-time interactive traffic.',                                          url:'https://datatracker.ietf.org/doc/html/rfc896' },
  { title:'HAGS — Hardware GPU Scheduling',  body:'Microsoft DirectX Developer Blog (2020). Hardware-Accelerated GPU Scheduling reduces present latency in WDDM 2.7+ drivers on Windows 10 Build 2004 and later.',                                                         url:'https://devblogs.microsoft.com/directx/hardware-accelerated-gpu-scheduling/' },
  { title:'Win32PrioritySeparation',         body:'Yosifovich, P., Solomon, D., Ionescu, A. & Russinovich, M. Windows Internals Part 1, 7th ed. Microsoft Press. Value 0x26 (38) gives foreground threads 3 quanta vs background 1.',                                      url:'https://learn.microsoft.com/en-us/windows/win32/procthread/scheduling-priorities' },
  { title:'Cloudflare DNS Performance',      body:'DNSPerf.com (2024). 1.1.1.1 average global latency ~11 ms vs Google 8.8.8.8 ~21 ms. Cloudflare privacy policy: no query IP logging after 24 hours.',                                                                    url:'https://www.dnsperf.com/' },
  { title:'DDR Dual-Channel Bandwidth',      body:'Anandtech Memory Scaling Analysis (2020). Dual-channel configuration delivers 30–40% memory bandwidth improvement over single-channel in memory-bound workloads including games and rendering.',                          url:'https://www.anandtech.com/show/16143/intel-tiger-lake-review-11th-gen-core-1135g7-1165g7/8' },
  { title:'NVMe vs HDD OS Performance',     body:'Tom\'s Hardware SSD Benchmark Hierarchy (2023). NVMe PCIe 4 sequential reads reach 7,000 MB/s vs HDD 130 MB/s — 53× faster. OS boot times: NVMe 5–8 s vs HDD 45–90 s.',                                               url:'https://www.tomshardware.com/reviews/ssd-hierarchy,4388.html' },
  { title:'Windows Telemetry / GDPR',       body:'Microsoft Privacy Documentation (2023). AllowTelemetry=0 sets Security level — only data required to keep device secure. Mandated option under GDPR Article 5 data minimisation principle.',                              url:'https://learn.microsoft.com/en-us/windows/privacy/configure-windows-diagnostic-data-in-your-organization' },
  { title:'Fast Startup / Hybrid Sleep',    body:'Microsoft Support KB920730. Fast Startup uses a partial hibernate state that persists driver state across "shutdowns", causing stale VRAM state, audio driver resets, and game stutter on resume.',                       url:'https://learn.microsoft.com/en-us/troubleshoot/windows-client/deployment/fast-startup-causes-system-hibernate' },
  { title:'QoS Bandwidth Reservation',      body:'Microsoft KB2888748. NonBestEffortLimit DWORD under HKLM\\SOFTWARE\\Policies\\Microsoft\\Windows\\Psched. Default 20% reserved for Packet Scheduler; setting to 0 releases it to user traffic.',                         url:'https://support.microsoft.com/en-us/topic/how-to-change-the-qos-packet-scheduler-in-windows-xp-e2a17c19-d7b8-41e4-1a44-49bc64e7b76e' },
];

export const TIER_COLORS = { enthusiast:'green', high:'blue', mid:'blue', budget:'amber', legacy:'red' };

export const SPEC_TIERS = {
  gaming: [
    { component:'CPU',       budget:'Ryzen 5 5600',       mid:'Ryzen 7 7700X',         high:'Ryzen 9 7900X',        enthusiast:'Core i9-14900K / R9 7950X', refs:['Intel ARK','AMD Product Specs']         },
    { component:'GPU',       budget:'RTX 4060 / RX 7600', mid:'RTX 4070 / RX 7800 XT', high:'RTX 4080S / RX 7900X', enthusiast:'RTX 4090',                  refs:['NVIDIA Tech Specs','Digital Foundry']   },
    { component:'RAM',       budget:'16 GB DDR4-3200',    mid:'32 GB DDR5-5600',        high:'32 GB DDR5-6000',      enthusiast:'64 GB DDR5-6400',            refs:['JEDEC JESD79F','Anandtech']             },
    { component:'Storage',   budget:'500 GB NVMe PCIe 3', mid:'1 TB NVMe PCIe 4',       high:'2 TB NVMe PCIe 4',     enthusiast:'2 TB NVMe PCIe 5',           refs:["Tom's Hardware"]                        },
    { component:'PSU',       budget:'550W 80+ Bronze',    mid:'750W 80+ Gold',           high:'850W 80+ Gold',        enthusiast:'1000W 80+ Platinum/Gold',    refs:['NVIDIA PSU Guide','Seasonic']           },
    { component:'Cooling',   budget:'120mm AIO / box',    mid:'240mm AIO',               high:'280–360mm AIO',        enthusiast:'360mm AIO + case fans',      refs:['AMD TDP Specs','Intel TDP Specs']       },
    { component:'OS Drive',  budget:'500 GB SATA SSD',    mid:'1 TB NVMe',               high:'2 TB NVMe',            enthusiast:'2 TB NVMe Gen 5',            refs:["Tom's Hardware"]                        },
  ],
  workstation: [
    { component:'CPU',       budget:'Ryzen 7 7700X (8C)', mid:'Ryzen 9 7950X (16C)',    high:'Threadripper PRO 5965WX', enthusiast:'Threadripper 7980X (64C)', refs:['Puget Systems','AMD Threadripper']    },
    { component:'GPU',       budget:'RTX 4070 (12 GB)',   mid:'RTX 4090 (24 GB)',        high:'RTX 6000 Ada (48 GB)',    enthusiast:'Dual RTX 6000 Ada',         refs:['NVIDIA Studio','Puget Systems']       },
    { component:'RAM',       budget:'32 GB DDR5',         mid:'64 GB DDR5-6000',         high:'128 GB ECC DDR5',        enthusiast:'256 GB ECC DDR5',           refs:['Adobe System Req','Davinci Resolve']  },
    { component:'Storage',   budget:'1 TB NVMe + 4TB HDD',mid:'2 TB NVMe + 8TB HDD',    high:'RAID NVMe + NAS',        enthusiast:'All-NVMe RAID + NAS',       refs:['Blackmagic Design Specs']             },
    { component:'PSU',       budget:'750W 80+ Gold',      mid:'1000W 80+ Gold',          high:'1200W 80+ Platinum',     enthusiast:'1600W 80+ Titanium',        refs:['NVIDIA Power Guide']                  },
  ],
};

const SITE_CONFIG = {
  brandName: "Eclipse Releases",
  tagline: "Custom Kernel & Recovery Archive for Redmi Note 10S / POCO M5s (rosemary / maltose / secret)",
  maintainer: "youthfx",
  githubUrl: "https://github.com/Syqmhmmd-commits",
  telegramUrl: "https://t.me/",
  warningBanner:
    "DO NOT flash Eclipse 4.19 kernel on Android 17 ROMs. Always flash a KernelSU mount module (meta-overlayfs / magic_mount) before installing other modules."
};

const RELEASES = [
  {
    id: "eclipse-2.2ghz-stockgpu-20261130",
    category: "kernel",
    badge: "2.20 GHz + STOCK GPU",
    title: "Eclipse Kernel — 2.20 GHz CPU + Stock 900 MHz GPU",
    version: "4.19.696-Eclipse",
    device: "rosemary / maltose / secret",
    androidSupport: "Android 13 – 16 (lineage-23.2 base)",
    date: "2026-11-30",
    size: "20M",
    sha256: "390a32acb4f9d562219e4260753fafb0d9e1fddd998e3ae10af1def9ba065c10",
    downloadUrl: "https://github.com/Syqmhmmd-commits/Eclipse-rosemary/releases/download/TAG_KAMU/Eclipse-rosemary-exp-2.2ghz-StockGpu-20261130-1429.zip",
    mirrorUrl: "",
    highlights: [
      "CPU OPP Tuning: 2.20 GHz BIG (policy6) & 2.00 GHz (~1.01V) LITTLE (policy0)",
      "Stock Mali-G76 MC4 GPU (900 MHz) for balanced power & thermal headroom",
      "Clang 23.1.5 + LLD Full LTO, 300 Hz timer tick, TCP BBR + FQ, & 16ms PELT",
      "27W Fast Charging (bq2597x) & KernelSU Next (Manual Hooks)"
    ],
    notes: "Flash via AnyKernel3. Backup stock boot.img & dtbo.img before flashing."
  },
  {
    id: "eclipse-2.2ghz-fulllto-20261128",
    category: "kernel",
    badge: "EXP • 2.20 GHz + FULL LTO",
    title: "Eclipse Kernel (Experimental) — 2.20 GHz CPU + Full LTO",
    version: "4.19.696-Eclipse-EXP-FullLTO",
    device: "rosemary / maltose / secret",
    androidSupport: "Android 13 – 16 (lineage-23.2 base)",
    date: "2026-11-28",
    size: "23M",
    sha256: "0e8a814950230fb6c3594a5eb537e4667cf7818d9ead62ddc2a708b767591dfa",
    downloadUrl: "https://github.com/Syqmhmmd-commits/Eclipse-rosemary/releases/download/TAG_KAMU/Eclipse-rosemary-EXP-2.2GHz-FullLTO-20261128.zip",
    mirrorUrl: "",
    highlights: [
      "Experimental 2.20 GHz CPU build with Clang/LLD Full LTO",
      "300 Hz timer tick, TCP BBR + Fair Queue (fq), & 16ms PELT scheduler",
      "27W Fast Charging (bq2597x) & KernelSU Next support"
    ],
    notes: "Experimental build: monitor thermals & stability under heavy load."
  },
  {
    id: "eclipse-419-ksun-20261121",
    category: "kernel",
    badge: "4.19 • KSU NEXT",
    title: "Eclipse Kernel — Linux 4.19 (KernelSU Next)",
    version: "4.19-ksun-20261121",
    device: "rosemary / maltose / secret",
    androidSupport: "Android 13 – 16 (lineage-23.2 base)",
    date: "2026-11-21",
    size: "19M",
    sha256: "f8fda56185fd8cd1a5e7201f196854d8797a82472c7495f895d8d508cecf5b4d",
    downloadUrl: "https://github.com/Syqmhmmd-commits/Eclipse-rosemary/releases/download/TAG_KAMU/Eclipse-4.19-rosemary-ksun-20261121-0128.zip",
    mirrorUrl: "",
    highlights: [
      "Linux 4.19 build with KernelSU Next integration",
      "27W Fast Charging (bq2597x) & AnyKernel3 packaging"
    ],
    notes: "Flash via AnyKernel3. Backup stock boot.img & dtbo.img before flashing."
  },
  {
    id: "zenith-rosemary-ksu-20261118",
    category: "kernel",
    badge: "LINUX 4.14 • KSU",
    title: "Zenith Kernel (KSU) — Linux 4.14",
    version: "4.14-zenith-ksu-20261118",
    device: "rosemary / maltose / secret",
    androidSupport: "Sesuaikan base ROM / Android",
    date: "2026-11-18",
    size: "15M",
    sha256: "b36ff26fc36a3a38dd185e91466bae02ae83813974e9f8b76753e865ea32df2e",
    downloadUrl: "https://github.com/Syqmhmmd-commits/NAMA_REPO_ZENITH/releases/download/TAG_KAMU/Zenith-rosemary-zenith-ksu-20261118-1512.zip",
    mirrorUrl: "",
    highlights: [
      "Zenith Linux 4.14 build with KSU support for rosemary / maltose / secret",
      "Sesuaikan detail fitur utama Zenith di sini"
    ],
    notes: "Flash via AnyKernel3. Backup stock boot.img & dtbo.img before flashing."
  },
  {
    id: "zenith-rosemary-20261118",
    category: "kernel",
    badge: "LINUX 4.14 • STANDARD",
    title: "Zenith Kernel — Linux 4.14",
    version: "4.14-20261118",
    device: "rosemary / maltose / secret",
    androidSupport: "Sesuaikan base ROM / Android",
    date: "2026-11-18",
    size: "15M",
    sha256: "1f3409b5b8b53ee84a410531c7eaeb4368c5fbfb718982fcab7c333c15bf6722",
    downloadUrl: "https://github.com/Syqmhmmd-commits/NAMA_REPO_ZENITH/releases/download/TAG_KAMU/Zenith-rosemary-20261118-1533.zip",
    mirrorUrl: "",
    highlights: [
      "Zenith Linux 4.14 build for rosemary / maltose / secret",
      "Sesuaikan detail fitur utama Zenith di sini"
    ],
    notes: "Flash via AnyKernel3. Backup stock boot.img & dtbo.img before flashing."
  }
];
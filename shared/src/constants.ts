export const VIDEO_MODES = ["basic", "pro", "storyboard", "duplicate"] as const
export const VIDEO_STATUSES = ["processing", "succeeded", "failed"] as const
export const ASPECT_RATIOS = ["9:16", "1:1", "16:9"] as const

export const INDONESIAN_UI = {
  // Page titles
  generateVideo: "Generate Video",
  videoHistory: "Video History",

  // Form labels - Basic
  productName: "Nama Produk",
  describeVideo: "Deskripsikan Video",
  selectAIModel: "Pilih Model AI",
  generationType: "Tipe Generasi",
  textToVideo: "Text to Video",
  imageToVideo: "Image to Video",
  videoDuration: "Durasi Video",
  resolution: "Resolusi",
  aspectRatio: "Rasio Aspek",
  generate: "Generate",

  // Form labels - Pro
  videoType: "Jenis Video",
  organic: "Organik",
  ads: "Iklan/Ads",
  modelGender: "Gender Model",
  female: "Wanita",
  male: "Pria",
  modelAge: "Usia Model",
  focusBodyArea: "Fokus Area Tubuh",
  beforeAfter: "Before & After",
  productCategory: "Kategori Produk",
  videoStyle: "Gaya Video",
  salesApproach: "Pendekatan Penjualan",
  softSelling: "Soft Selling",
  hardSelling: "Hard Selling",
  dominantColor: "Warna Dominan",
  hijab: "Kerudung/Hijab",
  wearHijab: "Pakai Kerudung",
  noHijab: "Tidak Pakai Kerudung",

  // Form labels - Storyboard
  globalVisualStyle: "Gaya Visual Global",
  musicVibe: "Nuansa Musik",
  scenes: "Scene",
  sceneTitle: "Judul Scene",
  sceneDescription: "Deskripsi Scene",
  sceneDuration: "Durasi Scene",
  focusShot: "Fokus Shot",
  addScene: "Tambah Scene",
  removeScene: "Hapus Scene",
  moveUp: "Naik",
  moveDown: "Turun",

  // Form labels - Duplicate
  uploadReferenceVideo: "Upload Video Referensi",
  analysisLanguage: "Bahasa Hasil Analisis",
  analyzeVideo: "Analisis Video",
  finalDescription: "Deskripsi Final",
  additionalNotes: "Catatan Tambahan",

  // Video History
  videoHistoryTitle: "Video History",
  videoHistorySubtitle: "Silahkan langsung download video anda karena hanya akan menampilkan 10 video terbaru saja!",
  search: "Cari",
  searchByProductName: "Cari berdasarkan nama produk",
  watch: "Tonton",
  download: "Download",
  checkStatus: "Cek Status",
  created: "Dibuat",
  duration: "Durasi",
  credits: "Kredit",

  // Status
  processing: "Diproses",
  succeeded: "Selesai",
  failed: "Gagal",

  // Modes
  modeBasic: "Basic",
  modePro: "Pro",
  modeStoryboard: "Storyboard",
  modeDuplicate: "Duplikat",

  // Messages
  generationStarted: "Proses generate dimulai. Cek status di Video History.",
  errorGenerating: "Gagal membuat video. Silakan coba lagi.",
  noVideosYet: "Belum ada video yang dihasilkan.",
}

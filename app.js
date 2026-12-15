const RANKS = [
  { rank: "RANK I – NOVICE", levels: "Level 1–2", desc: "Fondasi komunikasi, mendengarkan, dan memahami negosiasi." },
  { rank: "RANK II – TACTICIAN", levels: "Level 3–4", desc: "Mampu mengelola percakapan dan menggunakan taktik negosiasi." },
  { rank: "RANK III – STRATEGIST", levels: "Level 5–7", desc: "Mampu merancang strategi, mengelola konflik, dan mengoptimalkan kesepakatan." },
  { rank: "RANK IV – MASTER", levels: "Level 8–9", desc: "Mampu memimpin negosiasi kompleks dan multipihak." },
  { rank: "RANK V – GRANDMASTER", levels: "Level 10–12", desc: "Mampu menangani negosiasi internasional, diplomasi, dan situasi strategis global." }
];

const LEVELS = [
  {
    level: 1,
    rank: "RANK I – NOVICE",
    title: "Negotiation Beginner",
    estMonths: "Bagian Fase Foundation (1–2: 2 bulan)",
    competency: "Memahami dasar negosiasi",
    challenge: "Menyelesaikan kesepakatan sederhana",
    topic: "Pengertian, prinsip, jenis negosiasi",
    technique: "Persiapan dasar",
    knowledgeQ: {
      q: "Apa prinsip utama negosiasi yang berorientasi pada keberlanjutan hubungan jangka panjang?",
      options: [
        "Memaksimalkan kemenangan sepihak meski merusak kepercayaan lawan bicara",
        "Memahami kepentingan pihak lain, menjaga hubungan, dan mencari kesepakatan yang adil serta saling menguntungkan",
        "Menutup semua informasi sejak awal agar pihak lain tidak tahu batas penawaran"
      ],
      answer: 1
    }
  },
  {
    level: 2,
    rank: "RANK I – NOVICE",
    title: "Communication Apprentice",
    estMonths: "Bagian Fase Foundation (1–2: 2 bulan)",
    competency: "Komunikasi dan mendengarkan",
    challenge: "Menghadapi lawan bicara sulit",
    topic: "Komunikasi verbal dan nonverbal",
    technique: "Active Listening, Empathy",
    knowledgeQ: {
      q: "Langkah paling efektif saat menghadapi lawan bicara yang defensif atau sulit adalah...",
      options: [
        "Memotong kalimatnya agar cepat masuk ke angka penawaran",
        "Menggunakan Active Listening dan empati untuk menangkap emosi serta inti pesan sebelum merespons",
        "Merespons dengan nada tinggi agar posisi tawar terlihat dominan"
      ],
      answer: 1
    }
  },
  {
    level: 3,
    rank: "RANK II – TACTICIAN",
    title: "Negotiation Practitioner",
    estMonths: "Bagian Fase Tactical (3–4: 3 bulan)",
    competency: "Teknik bertanya dan menggali kepentingan",
    challenge: "Menemukan kebutuhan tersembunyi",
    topic: "Kepentingan, posisi, kebutuhan",
    technique: "Open-ended Questions, Probing",
    knowledgeQ: {
      q: "Mengapa membedakan 'posisi' (harga/tuntutan yang diucapkan) dari 'kepentingan' (alasan/kebutuhan di baliknya) sangat penting?",
      options: [
        "Karena kepentingan membuka ruang solusi kreatif yang tidak terlihat jika hanya memperdebatkan angka posisi",
        "Karena kepentingan selalu sama persis dengan harga awal yang disebut lawan bicara",
        "Agar kita bisa mengabaikan kebutuhan pihak lain sepenuhnya"
      ],
      answer: 0
    }
  },
  {
    level: 4,
    rank: "RANK II – TACTICIAN",
    title: "Tactical Negotiator",
    estMonths: "Bagian Fase Tactical (3–4: 3 bulan)",
    competency: "Taktik dan strategi negosiasi",
    challenge: "Menghadapi penawaran dan penolakan",
    topic: "Penawaran, konsesi, penolakan",
    technique: "Anchoring, Framing, Reframing",
    knowledgeQ: {
      q: "Apa fungsi 'reframing' ketika pihak lawan menolak penawaran awal?",
      options: [
        "Membingkai ulang isu dari sekadar biaya menjadi nilai manfaat, risiko, atau hasil jangka panjang",
        "Mengulang penawaran yang sama persis tanpa perubahan argumen",
        "Mengakhiri perundingan secara sepihak saat penolakan pertama muncul"
      ],
      answer: 0
    }
  },
  {
    level: 5,
    rank: "RANK III – STRATEGIST",
    title: "Strategic Negotiator",
    estMonths: "Bagian Fase Strategic (5–7: 5 bulan)",
    competency: "BATNA, ZOPA, dan leverage",
    challenge: "Membangun posisi tawar",
    topic: "BATNA, WATNA, ZOPA, reservation price",
    technique: "Strategic Planning",
    knowledgeQ: {
      q: "Jika opsi terbaik tanpa kesepakatan (BATNA) kita kuat, bagaimana pengaruhnya pada negosiasi?",
      options: [
        "Memberikan posisi tawar yang lebih rasional dan mencegah kita menerima kesepakatan yang merugikan",
        "Membuat kita boleh berbohong mengenai anggaran yang tersedia",
        "Menghapus kebutuhan untuk menghitung reservation price"
      ],
      answer: 0
    }
  },
  {
    level: 6,
    rank: "RANK III – STRATEGIST",
    title: "Professional Negotiator",
    estMonths: "Bagian Fase Strategic (5–7: 5 bulan)",
    competency: "Negosiasi bisnis dan kontrak",
    challenge: "Menyelesaikan transaksi kompleks",
    topic: "Kontrak, harga, kerja sama, transaksi",
    technique: "Deal Making, Conditional Bargaining",
    knowledgeQ: {
      q: "Dalam 'conditional bargaining', prinsip utama memberikan konsesi adalah...",
      options: [
        "Memberikan konsesi bersyarat ('Jika Anda menyetujui X, maka kami dapat mempertimbangkan Y') agar bernilai timbal balik",
        "Memberikan potongan harga besar di awal tanpa timbal balik apa pun",
        "Menyembunyikan klausul kewajiban pada bagian akhir kontrak"
      ],
      answer: 0
    }
  },
  {
    level: 7,
    rank: "RANK III – STRATEGIST",
    title: "Advanced Negotiator",
    estMonths: "Bagian Fase Strategic (5–7: 5 bulan)",
    competency: "Psikologi dan konflik",
    challenge: "Menghadapi pihak yang agresif",
    topic: "Emosi, konflik, tekanan, kebuntuan",
    technique: "Emotional Regulation, De-escalation",
    knowledgeQ: {
      q: "Saat perundingan mengalami kebuntuan dan emosi memanas, langkah de-eskalasi yang tepat adalah...",
      options: [
        "Menjaga regulasi emosi diri, menjeda ketegangan secara terukur, dan mengembalikan fokus pada fakta serta kepentingan bersama",
        "Membalas serangan personal dengan ancaman langsung",
        "Menyalahkan karakter lawan bicara di depan semua pihak"
      ],
      answer: 0
    }
  },
  {
    level: 8,
    rank: "RANK IV – MASTER",
    title: "Master Negotiator",
    estMonths: "Bagian Fase Mastery (8–9: 5 bulan)",
    competency: "Negosiasi multipihak",
    challenge: "Mengelola kepentingan banyak pihak",
    topic: "Negosiasi multipihak dan koalisi",
    technique: "Coalition Building, Multi-party Bargaining",
    knowledgeQ: {
      q: "Dalam negosiasi multipihak, tantangan utama 'coalition building' adalah...",
      options: [
        "Menyelaraskan kepentingan beragam kelompok secara transparan dan adil agar koalisi stabil tanpa menyingkirkan pihak kunci",
        "Mengadu domba seluruh pihak agar perundingan gagal",
        "Mengabaikan pemangku kepentingan minoritas"
      ],
      answer: 0
    }
  },
  {
    level: 9,
    rank: "RANK IV – MASTER",
    title: "Expert Negotiator",
    estMonths: "Bagian Fase Mastery (8–9: 5 bulan)",
    competency: "Negosiasi tingkat organisasi",
    challenge: "Menyelesaikan konflik strategis",
    topic: "Negosiasi organisasi dan kepemimpinan",
    technique: "Stakeholder Management",
    knowledgeQ: {
      q: "Mengapa 'stakeholder management' krusial dalam konflik strategis organisasi?",
      options: [
        "Karena implementasi keputusan bergantung pada dukungan, peran, dan keselarasan para pemangku kepentingan di lapangan",
        "Karena pemimpin cukup mengeluarkan perintah tanpa mendengar dampak lintas divisi",
        "Agar konflik organisasi dipendam tanpa penyelesaian akar masalah"
      ],
      answer: 0
    }
  },
  {
    level: 10,
    rank: "RANK V – GRANDMASTER",
    title: "International Negotiator",
    estMonths: "Bagian Fase Global (10–12: 9 bulan)",
    competency: "Negosiasi lintas budaya",
    challenge: "Negosiasi antarnegara",
    topic: "Perbedaan budaya dan kepentingan negara",
    technique: "Cross-cultural Negotiation",
    knowledgeQ: {
      q: "Dalam negosiasi lintas budaya, bagaimana menyikapi perbedaan gaya komunikasi langsung vs tidak langsung?",
      options: [
        "Menyesuaikan kepekaan konteks budaya, mengonfirmasi pemahaman secara hormat, dan menghindari asumsi stereotip",
        "Memaksakan gaya komunikasi sendiri sebagai satu-satunya standar yang benar",
        "Menganggap perbedaan budaya tidak memengaruhi makna kesepakatan"
      ],
      answer: 0
    }
  },
  {
    level: 11,
    rank: "RANK V – GRANDMASTER",
    title: "Diplomatic Strategist",
    estMonths: "Bagian Fase Global (10–12: 9 bulan)",
    competency: "Diplomasi dan geopolitik",
    challenge: "Simulasi perundingan internasional",
    topic: "Diplomasi, hubungan internasional, geopolitik",
    technique: "Diplomatic Negotiation",
    knowledgeQ: {
      q: "Ciri khas perundingan diplomatik yang efektif dalam isu sensitif adalah...",
      options: [
        "Menjaga martabat ('face-saving') para pihak, merumuskan bahasa kesepakatan yang presisi, dan membuka jalur komunikasi berkelanjutan",
        "Menggunakan retorika provokatif demi tepuk tangan sesaat",
        "Mengabaikan kepentingan keamanan dan stabilitas regional pihak lain"
      ],
      answer: 0
    }
  },
  {
    level: 12,
    rank: "RANK V – GRANDMASTER",
    title: "World-Class Negotiator",
    estMonths: "Bagian Fase Global (10–12: 9 bulan)",
    competency: "Integrasi seluruh kemampuan",
    challenge: "Simulasi krisis dan kesepakatan global",
    topic: "Krisis, perdamaian, perdagangan global",
    technique: "Integrated Strategic Negotiation",
    knowledgeQ: {
      q: "Pada tingkat integrasi tertinggi (krisis & kesepakatan global), kesepakatan disebut berhasil apabila...",
      options: [
        "Menyeimbangkan kepentingan strategis, etika, keadilan, mekanisme implementasi, dan stabilitas hubungan jangka panjang",
        "Hanya menghasilkan tanda tangan cepat tanpa memperhitungkan dampak krisis lanjutan",
        "Memenangkan satu pihak secara mutlak dengan mengorbankan keberlanjutan sistem"
      ],
      answer: 0
    }
  }
];

const CORE_SKILLS = [
  { name: "Communication", desc: "Berbicara, mendengar, bertanya, dan membaca situasi" },
  { name: "Psychology", desc: "Memahami emosi, motivasi, dan perilaku manusia" },
  { name: "Strategy", desc: "Menguasai BATNA, ZOPA, leverage, dan konsesi" },
  { name: "Leadership", desc: "Mengelola pihak, konflik, dan kepentingan" },
  { name: "Diplomacy", desc: "Menyelesaikan perbedaan dalam konteks lintas budaya dan internasional" }
];

const ACHIEVEMENTS = [
  { id: "first_deal", title: "Fair Deal Maker", desc: "Menyelesaikan misi dengan hubungan terjaga dan nilai adil." },
  { id: "hidden_finder", title: "Hidden Interest Detective", desc: "Berhasil mengungkap kepentingan tersembunyi lawan bicara." },
  { id: "ethics_keeper", title: "Ethical Strategist", desc: "Menyelesaikan simulasi tanpa pelanggaran etika." },
  { id: "level_up", title: "Rank Climber", desc: "Lulus ujian dan naik ke level berikutnya." }
];

const MISSIONS = [
  {
    id: "m01",
    code: "MISSION 01",
    tier: "Beginner • Level 1",
    title: "Negosiasi Harga",
    rewardXP: 100,
    brief: "Anda ingin membeli barang seharga Rp1.000.000. Penjual meminta Rp1.200.000.",
    objectives: [
      "Mendapatkan harga yang adil.",
      "Memahami kepentingan penjual.",
      "Tidak merusak hubungan.",
      "Menghasilkan kesepakatan yang saling menguntungkan."
    ],
    opponentStart: "Penjual: 'Barang ini langka dan kualitasnya bagus, saya buka di Rp1.200.000. Anggaran Anda Rp1.000.000 ya? Susah kalau segitu.'",
    steps: [
      {
        prompt: "Bagaimana respons pertama Anda?",
        choices: [
          {
            text: "Tanyakan alasan harga Rp1.200.000 dan apa yang paling penting bagi penjual (misalnya cepat laku, pembayaran tunai, atau repeat order).",
            trustDelta: 15,
            dealDelta: 15,
            revealsHidden: true,
            ethicsViolation: false,
            reply: "Penjual (kepentingan tersembunyi terungkap: butuh kas cepat hari ini untuk restok stok laris): 'Sejujurnya saya butuh dana cair hari ini untuk ambil stok baru, makanya saya pasang agak tinggi buat jaga-jaga.'"
          },
          {
            text: "Tekan penjual: 'Pokoknya saya cuma mau bayar Rp1.000.000, kalau tidak mau ya sudah saya cari tempat lain!'",
            trustDelta: -20,
            dealDelta: -10,
            revealsHidden: false,
            ethicsViolation: false,
            reply: "Penjual (tertekan): 'Kalau cuma mau menekan begitu, mending saya tahan dulu barangnya.'"
          },
          {
            text: "Klaim palsu: 'Teman saya bilang barang ini cacat dan cuma layak Rp700.000.'",
            trustDelta: -30,
            dealDelta: -20,
            revealsHidden: false,
            ethicsViolation: true,
            reply: "Penjual (kecewa karena merasa diperlakukan tidak jujur): 'Silakan dicek sendiri kondisinya, saya tidak suka cara menawar seperti itu.'"
          }
        ]
      },
      {
        prompt: "Setelah mengetahui penjual butuh kas cepat hari ini, tawaran kesepakatan mana yang paling adil dan saling menguntungkan?",
        choices: [
          {
            text: "Ajukan Rp1.080.000 dibayar tunai langsung hari ini dan tawarkan jadi pembeli rutin jika kualitas konsisten.",
            trustDelta: 20,
            dealDelta: 25,
            revealsHidden: false,
            ethicsViolation: false,
            reply: "Penjual (senyum puas): 'Deal di Rp1.080.000! Dana cair hari ini dan ada potensi langganan jangka panjang—ini adil buat kita berdua.'"
          },
          {
            text: "Tetap memaksa Rp1.000.000 tanpa kompensasi apa pun bagi penjual.",
            trustDelta: -10,
            dealDelta: 5,
            revealsHidden: false,
            ethicsViolation: false,
            reply: "Penjual (terpaksa melepas): 'Ya sudah, saya lepas Rp1.000.000, tapi saya merasa kurang pas.'"
          }
        ]
      }
    ]
  },
  {
    id: "m03",
    code: "MISSION 03",
    tier: "Practitioner • Level 3",
    title: "Menggali Kepentingan Tersembunyi Vendor",
    rewardXP: 180,
    brief: "Sebuah vendor pelatihan menolak menurunkan biaya proyek Rp150 juta menjadi Rp120 juta, padahal jadwal implementasi Anda sangat ketat.",
    objectives: [
      "Menggali kebutuhan tersembunyi vendor lewat pertanyaan terbuka.",
      "Menemukan titik temu nilai selain sekadar pemotongan harga.",
      "Menjaga kepercayaan kerja sama."
    ],
    opponentStart: "Vendor: 'Biaya Rp150 juta sudah standar tim senior kami. Turun ke Rp120 juta tidak menutup biaya operasional.'",
    steps: [
      {
        prompt: "Pertanyaan probing manakah yang paling tepat untuk menemukan kebutuhan tersembunyi vendor?",
        choices: [
          {
            text: "'Komponen biaya mana yang paling membebani tim Anda pada proyek ini, dan kondisi kerja sama seperti apa yang membuat skema ini tetap menarik bagi Anda?'",
            trustDelta: 20,
            dealDelta: 20,
            revealsHidden: true,
            ethicsViolation: false,
            reply: "Vendor (kepentingan tersembunyi terungkap: tim pelatih sedang menganggur 2 minggu bulan depan dan butuh studi kasus publik): 'Sebenarnya 2 minggu depan tim kami senggang, dan kami sangat butuh testimoni serta studi kasus lembaga kredibel.'"
          },
          {
            text: "'Kenapa mahal sekali? Kompetitor bisa lebih murah.'",
            trustDelta: -15,
            dealDelta: -10,
            revealsHidden: false,
            ethicsViolation: false,
            reply: "Vendor: 'Jika hanya membandingkan harga mentah, silakan pilih yang termurah.'"
          }
        ]
      },
      {
        prompt: "Bagaimana Anda merancang kesepakatan berbasis kepentingan tersebut?",
        choices: [
          {
            text: "Sepakati Rp128 juta dengan jadwal pada pekan senggang vendor, pembayaran termin cepat, serta testimoni resmi setelah hasil terukur.",
            trustDelta: 20,
            dealDelta: 25,
            revealsHidden: false,
            ethicsViolation: false,
            reply: "Vendor: 'Skema ini menjawab kebutuhan jadwal tim sekaligus memberi nilai portofolio. Kita bisa lanjutkan!'"
          },
          {
            text: "Menuntut Rp120 juta penuh dan meminta jam pelatihan ekstra gratis.",
            trustDelta: -20,
            dealDelta: -15,
            revealsHidden: false,
            ethicsViolation: false,
            reply: "Vendor: 'Terlalu berat bagi tim kami, negosiasi buntu.'"
          }
        ]
      }
    ]
  },
  {
    id: "m05",
    code: "MISSION 05",
    tier: "Strategist • Level 5",
    title: "BATNA, ZOPA & Posisi Tawar",
    rewardXP: 240,
    brief: "Anda memiliki alternatif pemasok lain (BATNA) dengan biaya setara Rp200 juta. Pemasok utama meminta Rp240 juta dengan batas toleransi Anda maksimal Rp215 juta.",
    objectives: [
      "Memanfaatkan BATNA secara terukur tanpa menggertak berlebihan.",
      "Menjaga kesepakatan berada di dalam ZOPA (zona kesepakatan).",
      "Membangun posisi tawar strategis."
    ],
    opponentStart: "Pemasok Utama: 'Harga kami Rp240 juta karena ketersediaan unit terbatas kuartal ini.'",
    steps: [
      {
        prompt: "Bagaimana Anda menggunakan posisi tawar berbasis BATNA dan ZOPA?",
        choices: [
          {
            text: "Sampaikan secara tenang bahwa Anda punya opsi alternatif di kisaran Rp200 juta, namun tetap ingin bekerja sama jika ada paket nilai/harga di bawah Rp215 juta.",
            trustDelta: 15,
            dealDelta: 25,
            revealsHidden: true,
            ethicsViolation: false,
            reply: "Pemasok Utama (kepentingan tersembunyi: ingin mengamankan volume kuartal ini): 'Baik, jika volume pesanan Anda pasti, kami bisa menyesuaikan ke Rp208 juta dengan pengiriman prioritas.'"
          },
          {
            text: "Mengarang-arang bahwa ada pihak ketiga yang siap membayar Rp400 juta untuk menekan pemasok.",
            trustDelta: -25,
            dealDelta: -15,
            revealsHidden: false,
            ethicsViolation: true,
            reply: "Pemasok Utama: 'Angka tersebut tidak relevan dengan kondisi pasar kami.'"
          }
        ]
      },
      {
        prompt: "Penawaran Rp208 juta sudah berada di bawah batas maksimal Rp215 juta. Langkah penutup terbaik adalah...",
        choices: [
          {
            text: "Mengunci kesepakatan Rp208 juta beserta jaminan SLA pengiriman dan kualitas secara tertulis.",
            trustDelta: 15,
            dealDelta: 20,
            revealsHidden: false,
            ethicsViolation: false,
            reply: "Pemasok Utama: 'Sepakat di Rp208 juta dengan SLA tertulis. Kesepakatan selesai dengan baik.'"
          },
          {
            text: "Menekan lagi hingga Rp150 juta meski sudah di bawah BATNA.",
            trustDelta: -20,
            dealDelta: -20,
            revealsHidden: false,
            ethicsViolation: false,
            reply: "Pemasok Utama: 'Maaf, di bawah batas bawah kami, kesepakatan batal.'"
          }
        ]
      }
    ]
  },
  {
    id: "m10",
    code: "BOSS 10–12",
    tier: "Grandmaster • Level 10–12",
    title: "Diplomasi & Kesepakatan Lintas Kepentingan",
    rewardXP: 350,
    brief: "Dua delegasi mitra menghadapi kebuntuan akibat perbedaan prioritas budaya dan tenggat krisis rantai pasok regional.",
    objectives: [
      "Melakukan de-eskalasi dan menghormati martabat para pihak.",
      "Mengintegrasikan kepentingan jangka panjang dan stabilitas.",
      "Menyelesaikan simulasi tingkat lanjut."
    ],
    opponentStart: "Delegasi Mitra: 'Kami merasa tuntutan jadwal baru mengabaikan kesiapan tim lokal kami dan terkesan sepihak.'",
    steps: [
      {
        prompt: "Langkah diplomasi pertama yang paling strategis adalah...",
        choices: [
          {
            text: "Mengakui tekanan tim lokal mereka secara hormat, memisahkan masalah urgensi krisis dari menyalahkan pihak, lalu mengusulkan jalur bertahap bersama.",
            trustDelta: 25,
            dealDelta: 25,
            revealsHidden: true,
            ethicsViolation: false,
            reply: "Delegasi Mitra: 'Pendekatan yang menghormati posisi kami membuat suasana jauh lebih konstruktif. Mari kita bahas fase prioritasnya.'"
          },
          {
            text: "Menuntut kepatuhan penuh atas jadwal lama karena kondisi darurat.",
            trustDelta: -25,
            dealDelta: -20,
            revealsHidden: false,
            ethicsViolation: false,
            reply: "Delegasi Mitra: 'Jika demikian, kami membekukan pembahasan tahap lanjutan.'"
          }
        ]
      },
      {
        prompt: "Untuk mengunci kesepakatan krisis yang berkelanjutan, keputusan terbaik adalah...",
        choices: [
          {
            text: "Menyusun kesepakatan bertahap dengan mekanisme evaluasi bersama, dukungan teknis transparan, dan perlindungan kepentingan inti kedua belah pihak.",
            trustDelta: 20,
            dealDelta: 25,
            revealsHidden: false,
            ethicsViolation: false,
            reply: "Delegasi Mitra: 'Kerangka kesepakatan ini adil, terukur, dan dapat dipertanggungjawabkan ke pimpinan masing-masing.'"
          },
          {
            text: "Memaksakan klausul sepihak yang membebankan seluruh risiko kepada mitra.",
            trustDelta: -30,
            dealDelta: -25,
            revealsHidden: false,
            ethicsViolation: true,
            reply: "Delegasi Mitra: 'Kesepakatan tidak adil seperti ini tidak akan bertahan.'"
          }
        ]
      }
    ]
  }
];

const STORAGE_KEY = "negotiation_grandmaster_state_v1";

let state = loadState();
let activeMission = null;
let stepIndex = 0;
let trust = 60;
let deal = 50;
let hiddenFound = false;
let ethicsViolation = false;

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) {
    console.warn(e);
  }
  return {
    unlockedLevel: 1,
    completedLevels: [],
    xp: 0,
    missionsCompleted: 0,
    achievements: [],
    examHistory: []
  };
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  renderHeader();
}

function getRankForLevel(lvlNum) {
  if (lvlNum <= 2) return RANKS[0];
  if (lvlNum <= 4) return RANKS[1];
  if (lvlNum <= 7) return RANKS[2];
  if (lvlNum <= 9) return RANKS[3];
  return RANKS[4];
}

function renderHeader() {
  const lvl = LEVELS.find((l) => l.level === state.unlockedLevel) || LEVELS[11];
  const rk = getRankForLevel(lvl.level);
  document.getElementById("rankBadge").textContent = `${rk.rank} • LEVEL ${lvl.level} / 12`;
  document.getElementById("currentTitle").textContent = lvl.title;
  document.getElementById("xpDisplay").textContent = `${state.xp} XP`;
  document.getElementById("missionsCount").textContent = `${state.missionsCompleted} Misi`;
}

function renderRoadmap() {
  const ranksEl = document.getElementById("ranksOverview");
  ranksEl.innerHTML = RANKS.map(
    (r) => `
    <div class="rank-card">
      <strong>${r.rank}</strong>
      <small>${r.levels}</small>
      <p>${r.desc}</p>
    </div>
  `
  ).join("");

  const grid = document.getElementById("levelsGrid");
  grid.innerHTML = LEVELS.map((l) => {
    const isDone = state.completedLevels.includes(l.level);
    const isUnlocked = l.level <= state.unlockedLevel;
    const cardClass = isDone ? "completed" : isUnlocked ? "active" : "locked";
    const pillClass = isDone ? "done" : isUnlocked ? "active" : "lock";
    const pillText = isDone ? "LULUS" : isUnlocked ? "AKTIF" : "TERKUNCI";

    return `
      <article class="level-card ${cardClass}">
        <div>
          <div class="level-top">
            <span class="lvl-tag">LEVEL ${l.level} • ${l.rank}</span>
            <span class="status-pill ${pillClass}">${pillText}</span>
          </div>
          <h3 style="margin:0.45rem 0;">${l.title}</h3>
          <div class="level-meta">
            <p><strong>Kompetensi:</strong> ${l.competency}</p>
            <p><strong>Tantangan:</strong> ${l.challenge}</p>
            <p><strong>Teknik:</strong> ${l.technique}</p>
            <p><strong>Estimasi:</strong> ${l.estMonths}</p>
          </div>
        </div>
        <button class="btn-secondary full-width" ${isUnlocked ? "" : "disabled"} onclick="openArenaForLevel(${l.level})">
          ${isUnlocked ? `Masuk Arena Level ${l.level}` : `Terkunci (Lulus Level ${l.level - 1})`}
        </button>
      </article>
    `;
  }).join("");
}

window.openArenaForLevel = function (lvlNum) {
  const sel = document.getElementById("missionSelect");
  if (lvlNum >= 10) sel.value = "m10";
  else if (lvlNum >= 5) sel.value = "m05";
  else if (lvlNum >= 3) sel.value = "m03";
  else sel.value = "m01";
  switchTab("arena");
  startMission();
};

function populateMissions() {
  const sel = document.getElementById("missionSelect");
  sel.innerHTML = MISSIONS.map((m) => `<option value="${m.id}">${m.code} — ${m.title} (${m.tier})</option>`).join("");
}

function startMission() {
  const id = document.getElementById("missionSelect").value;
  activeMission = MISSIONS.find((m) => m.id === id) || MISSIONS[0];
  stepIndex = 0;
  trust = 60;
  deal = 50;
  hiddenFound = false;
  ethicsViolation = false;

  document.getElementById("arenaStage").classList.remove("hidden");
  document.getElementById("missionCodeBadge").textContent = `${activeMission.code} • ${activeMission.tier}`;
  document.getElementById("missionTitleHeading").textContent = activeMission.title;
  document.getElementById("missionRewardBadge").textContent = `Reward: ${activeMission.rewardXP} XP`;
  document.getElementById("missionBriefText").textContent = activeMission.brief;
  document.getElementById("missionObjectivesList").innerHTML = activeMission.objectives.map((o) => `<li>${o}</li>`).join("");
  document.getElementById("missionOutcomeBox").classList.add("hidden");

  document.getElementById("dialogueLog").innerHTML = `
    <div class="log-entry opponent">${activeMission.opponentStart}</div>
  `;

  updateMeters();
  renderStepChoices();
}

function updateMeters() {
  document.getElementById("meterTrust").textContent = `${Math.max(0, Math.min(100, trust))}%`;
  document.getElementById("meterDeal").textContent = `${Math.max(0, Math.min(100, deal))}%`;
  document.getElementById("meterHidden").textContent = hiddenFound ? "Terungkap" : "Belum";
  document.getElementById("meterEthics").textContent = ethicsViolation ? "Pelanggaran Etika" : "Bersih";
}

function renderStepChoices() {
  const box = document.getElementById("choiceButtons");
  const step = activeMission.steps[stepIndex];
  if (!step) {
    finishMission();
    return;
  }

  box.innerHTML = step.choices
    .map(
      (c, idx) => `
      <button type="button" class="choice-btn" onclick="chooseOption(${idx})">
        <strong>Opsi ${idx + 1}:</strong> ${c.text}
      </button>
    `
    )
    .join("");
}

window.chooseOption = function (idx) {
  const step = activeMission.steps[stepIndex];
  const chosen = step.choices[idx];
  if (!chosen) return;

  trust += chosen.trustDelta;
  deal += chosen.dealDelta;
  if (chosen.revealsHidden) hiddenFound = true;
  if (chosen.ethicsViolation) ethicsViolation = true;

  const log = document.getElementById("dialogueLog");
  log.innerHTML += `
    <div class="log-entry player"><strong>Anda:</strong> ${chosen.text}</div>
    <div class="log-entry opponent">${chosen.reply}</div>
  `;

  updateMeters();
  stepIndex += 1;
  renderStepChoices();
};

function finishMission() {
  document.getElementById("choiceButtons").innerHTML = "";
  const success = trust >= 60 && deal >= 65 && !ethicsViolation;
  const outcomeBox = document.getElementById("missionOutcomeBox");
  outcomeBox.classList.remove("hidden");
  outcomeBox.className = `result-box ${success ? "pass" : "fail"}`;

  if (success) {
    state.xp += activeMission.rewardXP;
    state.missionsCompleted += 1;
    if (!state.achievements.includes("first_deal")) state.achievements.push("first_deal");
    if (hiddenFound && !state.achievements.includes("hidden_finder")) state.achievements.push("hidden_finder");
    if (!ethicsViolation && !state.achievements.includes("ethics_keeper")) state.achievements.push("ethics_keeper");

    document.getElementById("simCompletedCheck").checked = true;
    document.getElementById("noSeriousEthicsViolationCheck").checked = true;
    document.getElementById("examRoleplay").value = Math.min(100, Math.round((trust + deal) / 2));
    document.getElementById("examEthics").value = 95;

    saveState();
    renderAchievements();

    outcomeBox.innerHTML = `
      <strong>MISI BERHASIL! +${activeMission.rewardXP} XP</strong><br/>
      Kesepakatan tercapai dengan hubungan terjaga (${trust}%) dan nilai kesepakatan kuat (${deal}%). Status simulasi akhir di tab Ujian Kenaikan Level otomatis tercentang.
    `;
  } else {
    if (ethicsViolation) {
      document.getElementById("noSeriousEthicsViolationCheck").checked = false;
      document.getElementById("examEthics").value = 60;
    }
    outcomeBox.innerHTML = `
      <strong>MISI BELUM OPTIMAL</strong><br/>
      ${ethicsViolation ? "Terdeteksi pelanggaran etika serius. " : ""}Perkuat empati, penggalian kepentingan, dan keadilan kesepakatan lalu coba ulangi misi.
    `;
  }
}

function renderCurriculumTab() {
  document.getElementById("coreSkillsGrid").innerHTML = CORE_SKILLS.map(
    (s) => `
    <div class="pillar-card">
      <strong>${s.name}</strong>
      <span>${s.desc}</span>
    </div>
  `
  ).join("");

  document.getElementById("curriculumTableBody").innerHTML = LEVELS.map(
    (l) => `
    <tr>
      <td><strong>${l.level}</strong></td>
      <td>${l.title}<br/><small style="color:var(--muted);">${l.rank}</small></td>
      <td>${l.topic}</td>
      <td>${l.technique}</td>
    </tr>
  `
  ).join("");

  renderAchievements();
}

function renderAchievements() {
  document.getElementById("achievementsGrid").innerHTML = ACHIEVEMENTS.map((a) => {
    const unlocked = state.achievements.includes(a.id);
    return `
      <div class="ach-card ${unlocked ? "unlocked" : ""}">
        <strong>${unlocked ? "✓ " : "🔒 "}${a.title}</strong>
        <p style="color:var(--muted); margin-top:0.25rem;">${a.desc}</p>
      </div>
    `;
  }).join("");
}

function renderExamTab() {
  const lvl = LEVELS.find((l) => l.level === state.unlockedLevel) || LEVELS[11];
  document.getElementById("examLevelTitle").textContent = `Evaluasi Level ${lvl.level}: ${lvl.title}`;
  document.getElementById("examChallengeHint").textContent = `Kompetensi: ${lvl.competency} • Tantangan: ${lvl.challenge}`;

  document.getElementById("knowledgeQuestionText").textContent = lvl.knowledgeQ.q;
  document.getElementById("knowledgeOptionsBox").innerHTML = lvl.knowledgeQ.options
    .map(
      (opt, i) => `
      <label class="choice-btn">
        <input type="radio" name="kq_opt" value="${i}" />
        <span>${opt}</span>
      </label>
    `
    )
    .join("");
  document.getElementById("knowledgeFeedback").textContent = "";

  const hist = document.getElementById("examHistoryList");
  if (!state.examHistory.length) {
    hist.innerHTML = "<li>Belum ada riwayat ujian kenaikan level.</li>";
  } else {
    hist.innerHTML = state.examHistory
      .slice()
      .reverse()
      .map(
        (h) => `
        <li>
          <strong>Level ${h.level} (${h.title})</strong> — Nilai: <strong>${h.total}/100</strong> [${h.passed ? "LULUS" : "ULANGI"}]<br/>
          <small>${h.date} • K:${h.k} | S:${h.s} | R:${h.r} | E:${h.e}</small>
        </li>
      `
      )
      .join("");
  }
}

function checkKnowledgeTest() {
  const lvl = LEVELS.find((l) => l.level === state.unlockedLevel) || LEVELS[11];
  const sel = document.querySelector('input[name="kq_opt"]:checked');
  if (!sel) {
    document.getElementById("knowledgeFeedback").textContent = "Pilih salah satu jawaban terlebih dahulu.";
    return;
  }
  const ok = Number(sel.value) === lvl.knowledgeQ.answer;
  const score = ok ? 95 : 65;
  document.getElementById("examKnowledge").value = score;
  document.getElementById("knowledgeFeedback").textContent = ok
    ? `Benar! Skor Knowledge Test (${score}/100) diisikan ke form.`
    : `Kurang tepat. Skor Knowledge Test (${score}/100) diisikan—tinjau kembali materi ${lvl.topic}.`;
}

function evaluateLevelExam(e) {
  e.preventDefault();
  const lvl = LEVELS.find((l) => l.level === state.unlockedLevel) || LEVELS[11];

  const k = Number(document.getElementById("examKnowledge").value);
  const s = Number(document.getElementById("examStrategy").value);
  const r = Number(document.getElementById("examRoleplay").value);
  const eth = Number(document.getElementById("examEthics").value);
  const simDone = document.getElementById("simCompletedCheck").checked;
  const noSeriousViolation = document.getElementById("noSeriousEthicsViolationCheck").checked;
  const notes = document.getElementById("examReflectionNotes").value.trim();

  const total = Number((k * 0.2 + s * 0.25 + r * 0.35 + eth * 0.2).toFixed(1));

  const reasons = [];
  if (total < 85) reasons.push(`Nilai keseluruhan ${total} (minimal 85)`);
  if (k < 75 || s < 75 || r < 75 || eth < 75) reasons.push("Terdapat komponen ujian di bawah standar minimal 75");
  if (!simDone) reasons.push("Simulasi akhir / misi pada level ini belum diselesaikan");
  if (!noSeriousViolation) reasons.push("Terdapat pelanggaran etika serius");
  if (notes.length < 15) reasons.push("Catatan refleksi persiapan, proses, dan keberlanjutan hasil masih terlalu singkat");

  const passed = reasons.length === 0;
  const box = document.getElementById("examResultBox");
  box.classList.remove("hidden");
  box.className = `result-box ${passed ? "pass" : "fail"}`;

  if (passed) {
    if (!state.completedLevels.includes(lvl.level)) state.completedLevels.push(lvl.level);
    if (state.unlockedLevel < 12) state.unlockedLevel += 1;
    state.xp += 250;
    if (!state.achievements.includes("level_up")) state.achievements.push("level_up");

    box.innerHTML = `
      <strong>SELAMAT! LULUS LEVEL ${lvl.level} (${lvl.title})</strong><br/>
      Nilai Keseluruhan: <strong>${total}/100</strong> (+250 XP). ${
        lvl.level < 12 ? `Level ${state.unlockedLevel} kini terbuka!` : "Anda telah menuntaskan kurikulum hingga Level 12 (World-Class Negotiator)!"
      }
    `;
  } else {
    box.innerHTML = `
      <strong>BELUM MEMENUHI SYARAT KENAIKAN LEVEL (${total}/100)</strong>
      <ul style="margin:0.4rem 0 0 1.2rem;">${reasons.map((x) => `<li>${x}</li>`).join("")}</ul>
    `;
  }

  state.examHistory.push({
    level: lvl.level,
    title: lvl.title,
    k,
    s,
    r,
    e: eth,
    total,
    passed,
    date: new Date().toLocaleDateString("id-ID")
  });

  saveState();
  renderRoadmap();
  renderCurriculumTab();
  renderExamTab();
}

function switchTab(tabName) {
  document.querySelectorAll(".tab-btn").forEach((b) => b.classList.toggle("active", b.dataset.tab === tabName));
  document.querySelectorAll(".tab-panel").forEach((p) => p.classList.toggle("active", p.id === `tab-${tabName}`));
}

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".tab-btn").forEach((b) => b.addEventListener("click", () => switchTab(b.dataset.tab)));
  document.getElementById("btnStartMission").addEventListener("click", startMission);
  document.getElementById("btnCheckKnowledge").addEventListener("click", checkKnowledgeTest);
  document.getElementById("levelExamForm").addEventListener("submit", evaluateLevelExam);

  document.getElementById("btnExportSave").addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "negotiation-grandmaster-progress.json";
    a.click();
    URL.revokeObjectURL(url);
  });

  document.getElementById("btnResetGame").addEventListener("click", () => {
    if (confirm("Reset seluruh progres XP, level, dan riwayat ujian Negotiation Grandmaster?")) {
      localStorage.removeItem(STORAGE_KEY);
      state = loadState();
      renderHeader();
      renderRoadmap();
      renderCurriculumTab();
      renderExamTab();
    }
  });

  renderHeader();
  populateMissions();
  renderRoadmap();
  renderCurriculumTab();
  renderExamTab();
});

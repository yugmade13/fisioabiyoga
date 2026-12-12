import type { CONDITIONS } from "./site";

export type ConditionPage = {
  slug: string;
  /** Harus sama dengan nama di CONDITIONS supaya kartu di beranda tertaut. */
  condition: (typeof CONDITIONS)[number][0];
  /**
   * false = draf: hanya tampil di `npm run dev`, 404 di produksi.
   * Ubah ke true hanya setelah seluruh isi diperiksa fisioterapis.
   */
  published: boolean;
  /** Tanggal isi terakhir diperiksa, format YYYY-MM-DD. */
  updatedAt: string;
  title: string;
  description: string;
  heading: string;
  intro: string;
  waMessage: string;
  emergency?: { title: string; signs: readonly string[]; action: string };
  sections: readonly {
    title: string;
    paragraphs?: readonly string[];
    points?: readonly string[];
    /** Catatan untuk fisioterapis. Hanya tampil pada draf. */
    todo?: string;
  }[];
  faq: readonly { q: string; a: string }[];
};

export const CONDITION_PAGES: readonly ConditionPage[] = [
  {
    slug: "rehabilitasi-stroke",
    condition: "Stroke",
    published: true,
    updatedAt: "2026-12-12",
    title: "Fisioterapi Stroke di Sukoharjo & Solo | Abiyoga",
    description:
      "Fisioterapi pascastroke di Baki, Sukoharjo, dan homecare di Solo dan sekitarnya. Reservasi via WhatsApp minimal H-1.",
    heading: "Fisioterapi Rehabilitasi Stroke",
    intro:
      "Pendampingan latihan gerak dan aktivitas sehari-hari setelah stroke, di praktik Baki, Sukoharjo, atau melalui kunjungan rumah. Program disusun setelah asesmen kondisi pasien.",
    waMessage:
      "Halo Fisioterapi Abiyoga, saya ingin bertanya tentang fisioterapi untuk rehabilitasi stroke. Mohon informasi jadwal yang tersedia.",
    emergency: {
      title: "Gejala stroke baru adalah keadaan darurat",
      signs: [
        "Senyum tidak simetris atau wajah mencong",
        "Gerak separuh tubuh mendadak melemah",
        "Bicara mendadak pelo atau tidak nyambung",
        "Kebas atau baal separuh tubuh",
        "Penglihatan mendadak kabur",
        "Sakit kepala hebat yang muncul tiba-tiba atau gangguan keseimbangan",
      ],
      action:
        "Segera ke IGD rumah sakit terdekat atau hubungi 119. Jangan menunggu jadwal fisioterapi, termasuk bila gejalanya sempat hilang.",
    },
    sections: [
      {
        title: "Gangguan gerak yang sering dialami setelah stroke",
        paragraphs: [
          "Dampak stroke berbeda pada setiap orang. Keluhan yang dapat dikonsultasikan ke fisioterapis antara lain:",
        ],
        points: [
          "Kelemahan pada lengan atau tungkai di satu sisi tubuh",
          "Sulit duduk, berdiri, atau berpindah dari tempat tidur",
          "Keseimbangan terganggu dan sulit berjalan",
          "Otot terasa kaku",
          "Sulit menggunakan tangan untuk makan, berpakaian, atau memegang benda",
        ],
      },
      {
        title: "Kapan fisioterapi bisa dimulai",
        paragraphs: [
          "Rehabilitasi umumnya dianjurkan dimulai sedini mungkin setelah dokter menyatakan kondisi pasien stabil. Pasien yang sudah lama mengalami stroke juga tetap dapat berkonsultasi.",
        ],
      },
      {
        title: "Asesmen pada pertemuan pertama",
        paragraphs: [
          "Fisioterapis memeriksa kekuatan dan rentang gerak, keseimbangan, cara berpindah dan berjalan, fungsi tangan, serta aktivitas yang ingin dicapai kembali. Siapkan informasi berikut bila ada:",
        ],
        points: ["Resume medis atau surat dari dokter", "Hasil CT scan atau MRI", "Daftar obat yang sedang diminum"],
        todo: "Jelaskan urutan kunjungan pertama yang benar-benar dilakukan, termasuk perkiraan lamanya.",
      },
      {
        title: "Bentuk latihan",
        paragraphs: ["Jenis dan tingkat latihan disesuaikan dengan hasil asesmen. Contohnya:"],
        points: [
          "Latihan gerak sendi dan penguatan otot",
          "Latihan duduk, berdiri, dan berpindah posisi",
          "Latihan keseimbangan dan berjalan",
          "Latihan fungsi tangan untuk aktivitas sehari-hari",
        ],
        todo: "Sesuaikan dengan latihan dan alat yang dipakai di praktik. Tambahkan 1–2 contoh nyata tanpa identitas pasien.",
      },
      {
        title: "Peran keluarga di rumah",
        points: [
          "Ikuti latihan rumah yang sudah diajarkan, jangan menambah beban sendiri",
          "Hindari menarik lengan yang lemah saat membantu pasien berpindah",
          "Singkirkan benda atau alas licin yang berisiko membuat jatuh",
          "Hentikan latihan bila muncul nyeri dada, sesak, atau pusing berat, lalu hubungi tenaga medis",
        ],
        todo: "Tambahkan saran yang paling sering Anda sampaikan kepada keluarga pasien.",
      },
      {
        title: "Di klinik atau homecare",
        paragraphs: [
          "Homecare dapat dipertimbangkan bila pasien sulit bepergian atau latihannya perlu disesuaikan dengan kondisi rumah. Kunjungan ke praktik di Kadilangu, Baki, cocok bila pasien dapat diantar dengan aman.",
        ],
      },
    ],
    faq: [
      {
        q: "Berapa kali fisioterapi stroke diperlukan?",
        a: "Frekuensinya berbeda pada setiap pasien dan dibicarakan setelah asesmen, lalu ditinjau kembali sesuai perkembangan.",
      },
      {
        q: "Apakah pasien stroke bisa pulih total?",
        a: "Hasilnya berbeda pada setiap pasien dan tidak dapat dijanjikan. Fisioterapi bertujuan membantu mengoptimalkan fungsi gerak dan kemandirian.",
      },
      {
        q: "Stroke sudah lama, apakah masih bisa fisioterapi?",
        a: "Bisa dikonsultasikan. Fisioterapis akan menilai kemampuan saat ini dan menyusun tujuan latihan yang realistis.",
      },
      {
        q: "Apakah terapis bisa datang ke rumah?",
        a: "Bisa, untuk lokasi di area layanan homecare. Sampaikan alamat atau kecamatan Anda melalui WhatsApp agar dapat dikonfirmasi.",
      },
    ],
  },
  {
    slug: "bells-palsy",
    condition: "Bell's Palsy",
    published: true,
    updatedAt: "2026-12-12",
    title: "Fisioterapi Bell's Palsy di Sukoharjo & Solo | Abiyoga",
    description:
      "Fisioterapi Bell's Palsy di Baki, Sukoharjo, dan homecare di Solo dan sekitarnya. Latihan otot wajah sesuai kondisi. Reservasi minimal H-1.",
    heading: "Fisioterapi Bell's Palsy",
    intro:
      "Bell's Palsy adalah kelemahan mendadak pada otot di satu sisi wajah. Fisioterapi membantu melatih fungsi otot wajah sesuai kondisi pasien.",
    waMessage:
      "Halo Fisioterapi Abiyoga, saya ingin bertanya tentang fisioterapi untuk Bell's Palsy. Mohon informasi jadwal yang tersedia.",
    emergency: {
      title: "Wajah mendadak lemah? Periksakan ke dokter dulu",
      signs: [
        "Disertai lemah atau kebas pada lengan atau tungkai",
        "Disertai bicara pelo, bingung, atau gangguan penglihatan mendadak",
        "Muncul ruam atau lepuhan di sekitar telinga",
        "Mata merah, nyeri, atau pandangan kabur",
      ],
      action:
        "Bila ada tanda stroke, segera ke IGD atau hubungi 119. Bila hanya wajah yang lemah, tetap periksakan ke dokter secepatnya, sebaiknya dalam 72 jam, karena pengobatan dari dokter paling bermanfaat bila dimulai dini.",
    },
    sections: [
      {
        title: "Keluhan yang umum dirasakan",
        points: [
          "Satu sisi wajah sulit digerakkan, termasuk dahi",
          "Kelopak mata sulit menutup rapat",
          "Sudut mulut turun, air mudah keluar saat minum atau berkumur",
          "Rasa pengecapan atau pendengaran terasa berubah",
        ],
      },
      {
        title: "Peran fisioterapi",
        paragraphs: [
          "Fisioterapis menilai kemampuan gerak tiap bagian wajah, lalu menyusun latihan yang dipantau perkembangannya. Contohnya:",
        ],
        points: [
          "Latihan gerak wajah di depan cermin secara perlahan",
          "Pijatan lembut pada otot wajah",
          "Edukasi agar tidak memaksakan gerakan yang membuat otot lain ikut tertarik",
        ],
        todo: "Sebutkan modalitas atau alat yang benar-benar dipakai di praktik, bila ada, dan kapan dipakai.",
      },
      {
        title: "Menjaga mata di rumah",
        paragraphs: [
          "Mata yang tidak menutup rapat mudah kering dan teriritasi. Ikuti anjuran dokter soal tetes atau salep mata, lindungi mata dari debu dan angin, dan pastikan mata tertutup saat tidur.",
        ],
        todo: "Tambahkan saran perawatan di rumah yang biasa Anda berikan.",
      },
    ],
    faq: [
      {
        q: "Apakah Bell's Palsy sama dengan stroke?",
        a: "Tidak. Bell's Palsy mengenai saraf wajah, sedangkan stroke mengenai otak. Keduanya bisa tampak mirip, jadi pemeriksaan dokter diperlukan untuk memastikannya.",
      },
      {
        q: "Berapa lama pemulihannya?",
        a: "Banyak pasien membaik dalam beberapa minggu hingga bulan, tetapi lamanya berbeda-beda dan sebagian masih menyisakan keluhan.",
      },
      {
        q: "Bolehkah latihan sendiri di rumah?",
        a: "Boleh, sesuai gerakan yang sudah diajarkan. Lakukan perlahan dan jangan berlebihan.",
      },
    ],
  },
  {
    slug: "carpal-tunnel-syndrome",
    condition: "Carpal Tunnel Syndrome",
    published: true,
    updatedAt: "2026-12-12",
    title: "Fisioterapi Carpal Tunnel Syndrome Sukoharjo | Abiyoga",
    description:
      "Tangan kesemutan atau kebas? Fisioterapi carpal tunnel syndrome di Baki, Sukoharjo, dekat Solo. Reservasi via WhatsApp minimal H-1.",
    heading: "Fisioterapi Carpal Tunnel Syndrome",
    intro:
      "Carpal tunnel syndrome terjadi ketika saraf di pergelangan tangan tertekan, sehingga jari terasa kesemutan, kebas, atau lemah.",
    waMessage:
      "Halo Fisioterapi Abiyoga, saya ingin bertanya tentang fisioterapi untuk carpal tunnel syndrome. Mohon informasi jadwal yang tersedia.",
    emergency: {
      title: "Segera periksakan ke dokter bila",
      signs: [
        "Kebas menetap sepanjang hari",
        "Otot di pangkal ibu jari tampak mengecil",
        "Sering menjatuhkan benda karena genggaman melemah",
        "Keluhan muncul setelah jatuh atau cedera pergelangan tangan",
      ],
      action:
        "Keluhan seperti ini perlu dinilai dokter. Bila kelemahan tangan muncul mendadak bersama wajah mencong atau bicara pelo, segera ke IGD.",
    },
    sections: [
      {
        title: "Tanda yang sering muncul",
        points: [
          "Kesemutan pada ibu jari, telunjuk, jari tengah, dan sebagian jari manis",
          "Keluhan memberat pada malam hari atau saat bangun tidur",
          "Tidak nyaman saat lama memegang ponsel, setir, atau alat kerja",
          "Sulit mengancingkan baju atau memegang benda kecil",
        ],
      },
      {
        title: "Peran fisioterapi",
        paragraphs: ["Penanganan disesuaikan dengan beratnya keluhan dan kegiatan sehari-hari pasien, misalnya:"],
        points: [
          "Saran pemakaian penyangga pergelangan tangan, terutama saat tidur",
          "Latihan luncur saraf dan tendon",
          "Pengaturan posisi tangan dan jeda saat bekerja",
        ],
        todo: "Sesuaikan dengan penanganan yang dilakukan di praktik, termasuk modalitas bila ada.",
      },
      {
        title: "Kebiasaan yang bisa membantu",
        paragraphs: [
          "Usahakan pergelangan tangan tetap lurus saat mengetik atau memegang alat, beri jeda pada gerakan berulang, dan hindari tidur dengan tangan tertekuk di bawah kepala.",
        ],
      },
    ],
    faq: [
      {
        q: "Apakah semua tangan kesemutan berarti carpal tunnel syndrome?",
        a: "Tidak. Kesemutan juga bisa berasal dari leher, gula darah tinggi, atau sebab lain. Karena itu diperlukan pemeriksaan.",
      },
      {
        q: "Apakah harus operasi?",
        a: "Tidak selalu. Keluhan ringan hingga sedang sering dicoba ditangani tanpa operasi terlebih dahulu. Bila keluhan berat atau tidak membaik, dokter dapat menyarankan tindakan lain.",
      },
      {
        q: "Apakah boleh tetap bekerja?",
        a: "Umumnya boleh, dengan penyesuaian posisi tangan dan jeda. Hal ini dibicarakan setelah asesmen.",
      },
    ],
  },
  {
    slug: "frozen-shoulder",
    condition: "Frozen Shoulder",
    published: true,
    updatedAt: "2026-12-12",
    title: "Fisioterapi Frozen Shoulder di Sukoharjo & Solo | Abiyoga",
    description:
      "Bahu nyeri dan kaku? Fisioterapi frozen shoulder di Baki, Sukoharjo, dan homecare di Solo dan sekitarnya. Reservasi minimal H-1.",
    heading: "Fisioterapi Frozen Shoulder",
    intro:
      "Frozen shoulder membuat bahu nyeri dan kaku, sehingga gerakan seperti menyisir atau meraih punggung menjadi sulit.",
    waMessage:
      "Halo Fisioterapi Abiyoga, saya ingin bertanya tentang fisioterapi untuk frozen shoulder. Mohon informasi jadwal yang tersedia.",
    emergency: {
      title: "Periksakan ke dokter lebih dulu bila",
      signs: [
        "Nyeri muncul setelah jatuh atau benturan",
        "Lengan mendadak tidak bisa diangkat",
        "Bahu bengkak, merah, atau panas, apalagi disertai demam",
        "Nyeri bahu atau lengan kiri disertai nyeri dada atau sesak",
      ],
      action: "Nyeri dada atau sesak adalah keadaan darurat: segera ke IGD atau hubungi 119.",
    },
    sections: [
      {
        title: "Tahapan yang umum",
        paragraphs: ["Perjalanan frozen shoulder biasanya bertahap, dan lamanya bisa berbulan-bulan hingga bertahun-tahun:"],
        points: [
          "Fase nyeri: nyeri dominan, sering mengganggu tidur",
          "Fase kaku: nyeri berkurang, gerak bahu sangat terbatas",
          "Fase pemulihan: gerak bahu berangsur membaik",
        ],
      },
      {
        title: "Peran fisioterapi",
        paragraphs: ["Latihan disesuaikan dengan fase. Saat masih sangat nyeri, latihan dibuat ringan. Contohnya:"],
        points: [
          "Latihan ayun lengan",
          "Peregangan bahu secara bertahap",
          "Mobilisasi sendi oleh fisioterapis",
          "Penguatan otot saat gerak sudah membaik",
        ],
        todo: "Sesuaikan daftar ini dan tambahkan cara Anda menentukan fase serta memantau kemajuan gerak bahu.",
      },
      {
        title: "Di rumah",
        paragraphs: [
          "Tetap gunakan lengan untuk kegiatan ringan yang tidak memicu nyeri hebat. Saat tidur, sanggah lengan dengan bantal. Hindari memaksa bahu dengan hentakan.",
        ],
        todo: "Tambahkan latihan rumah yang biasa Anda ajarkan.",
      },
    ],
    faq: [
      {
        q: "Apakah frozen shoulder bisa sembuh sendiri?",
        a: "Sebagian membaik seiring waktu, tetapi prosesnya lama dan kekakuan bisa tersisa. Latihan yang sesuai membantu menjaga fungsi selama masa itu.",
      },
      {
        q: "Bolehkah bahu dipijat atau ditarik paksa?",
        a: "Sebaiknya tidak. Tarikan paksa dapat memperberat nyeri dan berisiko cedera.",
      },
      {
        q: "Apakah ada hubungannya dengan diabetes?",
        a: "Frozen shoulder lebih sering terjadi pada orang dengan diabetes. Beri tahu fisioterapis bila Anda memilikinya.",
      },
    ],
  },
  {
    slug: "osteoarthritis-lutut",
    condition: "Osteoarthritis Lutut",
    published: true,
    updatedAt: "2026-12-12",
    title: "Fisioterapi Nyeri Lutut (OA) Sukoharjo & Solo | Abiyoga",
    description:
      "Fisioterapi osteoarthritis lutut di Baki, Sukoharjo, dan homecare di Solo dan sekitarnya. Latihan penguatan sesuai kondisi. Reservasi H-1.",
    heading: "Fisioterapi Osteoarthritis Lutut",
    intro:
      "Osteoarthritis lutut sering menimbulkan nyeri dan kaku saat berjalan, naik tangga, atau bangun dari duduk. Latihan yang tepat adalah bagian penting dari penanganannya.",
    waMessage:
      "Halo Fisioterapi Abiyoga, saya ingin bertanya tentang fisioterapi untuk nyeri lutut (osteoarthritis). Mohon informasi jadwal yang tersedia.",
    emergency: {
      title: "Periksakan ke dokter lebih dulu bila",
      signs: [
        "Lutut bengkak, merah, dan panas, apalagi disertai demam",
        "Tidak bisa menumpu badan setelah jatuh atau terpelintir",
        "Lutut terkunci dan tidak bisa diluruskan",
        "Betis bengkak dan nyeri",
      ],
      action: "Bila betis bengkak disertai sesak atau nyeri dada, segera ke IGD atau hubungi 119.",
    },
    sections: [
      {
        title: "Keluhan yang sering dirasakan",
        points: [
          "Nyeri saat atau setelah berjalan jauh",
          "Kaku sebentar di pagi hari atau setelah lama duduk",
          "Terasa atau terdengar bunyi saat lutut digerakkan",
          "Sulit jongkok, naik turun tangga, atau berdiri dari kursi rendah",
        ],
      },
      {
        title: "Peran fisioterapi",
        paragraphs: ["Tujuannya menjaga lutut tetap kuat dan bisa dipakai beraktivitas, antara lain lewat:"],
        points: [
          "Penguatan otot paha dan pinggul",
          "Latihan rentang gerak lutut",
          "Latihan keseimbangan dan pola jalan",
          "Saran alat bantu jalan bila diperlukan",
        ],
        todo: "Sesuaikan dengan program latihan dan modalitas yang dipakai di praktik.",
      },
      {
        title: "Kebiasaan sehari-hari",
        paragraphs: [
          "Tetap aktif sesuai kemampuan, misalnya berjalan santai atau bersepeda statis. Bila berat badan berlebih, menurunkannya dapat mengurangi beban lutut.",
        ],
        todo: "Tambahkan saran untuk kebiasaan setempat, misalnya jongkok, duduk di lantai, atau ibadah.",
      },
    ],
    faq: [
      {
        q: "Lutut nyeri, apakah sebaiknya banyak istirahat?",
        a: "Terlalu lama diam dapat membuat otot makin lemah. Aktivitas tetap dianjurkan dengan takaran yang disesuaikan.",
      },
      {
        q: "Apakah perlu rontgen dulu?",
        a: "Tidak selalu. Bila sudah punya hasil rontgen, bawalah. Bila diperlukan pemeriksaan tambahan, fisioterapis akan menyarankan ke dokter.",
      },
      {
        q: "Apakah latihan boleh terasa sakit?",
        a: "Rasa tidak nyaman ringan bisa terjadi. Bila nyeri tajam, bengkak, atau keluhan memberat sampai esok hari, sampaikan agar latihan disesuaikan.",
      },
    ],
  },
  {
    slug: "nyeri-leher",
    condition: "Nyeri Leher",
    published: true,
    updatedAt: "2026-12-12",
    title: "Fisioterapi Nyeri Leher di Sukoharjo & Solo | Abiyoga",
    description:
      "Leher kaku dan nyeri? Fisioterapi nyeri leher di Baki, Sukoharjo, dan homecare di Solo dan sekitarnya. Reservasi via WhatsApp minimal H-1.",
    heading: "Fisioterapi Nyeri Leher",
    intro:
      "Nyeri leher sering berkaitan dengan posisi kerja yang lama, ketegangan otot, atau perubahan pada sendi leher. Penanganan diawali dengan mencari gerakan dan kebiasaan yang memicunya.",
    waMessage:
      "Halo Fisioterapi Abiyoga, saya ingin bertanya tentang fisioterapi untuk nyeri leher. Mohon informasi jadwal yang tersedia.",
    emergency: {
      title: "Segera ke IGD bila nyeri leher disertai",
      signs: [
        "Riwayat jatuh atau kecelakaan",
        "Lemah atau kebas pada lengan atau tungkai, atau sulit berjalan",
        "Demam dan leher sangat kaku",
        "Sakit kepala hebat mendadak",
      ],
      action: "Jangan menunggu jadwal fisioterapi dan jangan memijat leher. Hubungi 119 bila perlu.",
    },
    sections: [
      {
        title: "Keluhan yang bisa dikonsultasikan",
        points: [
          "Leher kaku atau sulit menoleh",
          "Nyeri menjalar ke bahu atau lengan",
          "Tegang di leher dan sakit kepala setelah lama bekerja",
        ],
      },
      {
        title: "Peran fisioterapi",
        points: [
          "Latihan gerak leher dan bahu",
          "Penguatan otot penopang leher",
          "Terapi manual bila sesuai hasil asesmen",
          "Saran posisi kerja dan penggunaan ponsel",
        ],
        todo: "Sesuaikan dengan teknik yang Anda pakai.",
      },
      {
        title: "Di tempat kerja dan rumah",
        paragraphs: [
          "Letakkan layar setinggi pandangan, ganti posisi secara berkala, dan hindari menunduk lama saat memakai ponsel. Pilih bantal yang membuat leher terasa nyaman dan tidak tertekuk.",
        ],
      },
    ],
    faq: [
      {
        q: "Apakah boleh leher dibunyikan sendiri?",
        a: "Sebaiknya tidak, terutama bila disertai nyeri menjalar atau kebas.",
      },
      {
        q: "Apakah nyeri leher bisa membuat tangan kesemutan?",
        a: "Bisa, bila saraf di leher ikut terganggu. Kesemutan yang menetap atau disertai kelemahan perlu diperiksa.",
      },
      {
        q: "Perlukah memakai penyangga leher?",
        a: "Tidak rutin. Pemakaian lama dapat membuat otot leher kurang aktif, kecuali dianjurkan dokter.",
      },
    ],
  },
  {
    slug: "nyeri-punggung-bawah",
    condition: "Nyeri Punggung Bawah",
    published: true,
    updatedAt: "2026-12-12",
    title: "Fisioterapi Nyeri Punggung Bawah Sukoharjo | Abiyoga",
    description:
      "Sakit pinggang mengganggu aktivitas? Fisioterapi nyeri punggung bawah di Baki, Sukoharjo, dan homecare sekitar Solo. Reservasi minimal H-1.",
    heading: "Fisioterapi Nyeri Punggung Bawah",
    intro:
      "Nyeri punggung bawah atau sakit pinggang adalah keluhan yang sangat umum. Fisioterapi membantu Anda kembali bergerak dan beraktivitas secara bertahap.",
    waMessage:
      "Halo Fisioterapi Abiyoga, saya ingin bertanya tentang fisioterapi untuk nyeri punggung bawah. Mohon informasi jadwal yang tersedia.",
    emergency: {
      title: "Segera ke IGD bila nyeri punggung disertai",
      signs: [
        "Sulit menahan atau sulit mengeluarkan kencing atau buang air besar",
        "Kebas di sekitar selangkangan dan bokong",
        "Tungkai makin lemah",
        "Muncul setelah jatuh keras atau kecelakaan",
      ],
      action:
        "Tanda tersebut bisa berbahaya dan tidak boleh ditunda. Periksakan juga ke dokter bila ada demam, berat badan turun tanpa sebab, atau riwayat kanker.",
    },
    sections: [
      {
        title: "Kapan bisa dikonsultasikan",
        points: [
          "Pinggang nyeri saat membungkuk, mengangkat, atau lama duduk",
          "Kaku saat bangun tidur",
          "Nyeri berulang yang membuat ragu bergerak",
        ],
      },
      {
        title: "Peran fisioterapi",
        paragraphs: [
          "Sebagian besar nyeri pinggang tidak berasal dari penyakit berbahaya, dan tetap bergerak sesuai kemampuan umumnya lebih baik daripada tirah baring lama. Program dapat berisi:",
        ],
        points: [
          "Latihan kelenturan dan penguatan otot punggung, perut, dan pinggul",
          "Latihan bertahap untuk kembali ke aktivitas",
          "Penjelasan cara mengangkat dan mengatur beban kerja",
        ],
        todo: "Sesuaikan dengan teknik dan modalitas yang dipakai di praktik.",
      },
      {
        title: "Saat nyeri kambuh di rumah",
        paragraphs: [
          "Cari posisi yang nyaman untuk sementara, lalu mulai bergerak pelan begitu memungkinkan. Kurangi dulu angkat beban berat, bukan menghentikan semua kegiatan.",
        ],
        todo: "Tambahkan 1–2 latihan awal yang aman menurut Anda.",
      },
    ],
    faq: [
      {
        q: "Apakah sakit pinggang pasti saraf kejepit?",
        a: "Tidak. Banyak nyeri pinggang berasal dari otot dan sendi. Keluhan yang menjalar ke tungkai perlu dinilai lebih lanjut.",
      },
      {
        q: "Apakah perlu MRI sebelum fisioterapi?",
        a: "Umumnya tidak, kecuali ada tanda bahaya atau dianjurkan dokter.",
      },
      {
        q: "Bolehkah berolahraga?",
        a: "Umumnya boleh, dimulai dari yang ringan dan ditingkatkan bertahap.",
      },
    ],
  },
  {
    slug: "ischialgia",
    condition: "Ischialgia",
    published: true,
    updatedAt: "2026-12-12",
    title: "Fisioterapi Ischialgia di Sukoharjo & Solo | Abiyoga",
    description:
      "Nyeri menjalar dari bokong ke kaki? Fisioterapi ischialgia di Baki, Sukoharjo, dan homecare di Solo dan sekitarnya. Reservasi minimal H-1.",
    heading: "Fisioterapi Ischialgia",
    intro:
      "Ischialgia adalah nyeri yang menjalar dari pinggang atau bokong ke tungkai, sering disertai kesemutan. Sebagian orang menyebutnya saraf kejepit, tetapi penyebabnya bisa beragam.",
    waMessage:
      "Halo Fisioterapi Abiyoga, saya ingin bertanya tentang fisioterapi untuk ischialgia. Mohon informasi jadwal yang tersedia.",
    emergency: {
      title: "Segera ke IGD bila muncul",
      signs: [
        "Gangguan kencing atau buang air besar",
        "Kebas di selangkangan dan bokong",
        "Telapak kaki sulit diangkat atau tungkai makin lemah",
        "Keluhan pada kedua tungkai yang memburuk",
      ],
      action: "Tanda tersebut perlu penanganan medis segera. Hubungi 119 bila tidak bisa berangkat sendiri.",
    },
    sections: [
      {
        title: "Ciri keluhan",
        points: [
          "Nyeri seperti tertarik, terbakar, atau tersetrum di sepanjang tungkai",
          "Biasanya di satu sisi",
          "Memberat saat lama duduk, batuk, atau membungkuk",
          "Disertai kebas atau kesemutan di betis atau kaki",
        ],
      },
      {
        title: "Peran fisioterapi",
        paragraphs: [
          "Asesmen mencari asal keluhan, misalnya dari tulang belakang atau otot di sekitar bokong, serta memeriksa kekuatan, rasa raba, dan refleks. Program dapat berisi:",
        ],
        points: [
          "Posisi dan gerakan yang meredakan penjalaran",
          "Latihan luncur saraf",
          "Penguatan otot penopang tulang belakang dan pinggul",
        ],
        todo: "Sesuaikan dengan pemeriksaan dan penanganan yang Anda lakukan.",
      },
      {
        title: "Memantau perkembangan",
        paragraphs: [
          "Perhatikan sejauh mana nyeri menjalar. Bila penjalarannya makin pendek, biasanya itu pertanda baik. Bila makin jauh atau kaki terasa melemah, segera sampaikan.",
        ],
        todo: "Tambahkan saran posisi duduk dan tidur yang biasa Anda berikan.",
      },
    ],
    faq: [
      {
        q: "Apakah ischialgia harus operasi?",
        a: "Banyak kasus membaik tanpa operasi. Operasi dipertimbangkan dokter pada kondisi tertentu, misalnya kelemahan yang makin berat.",
      },
      {
        q: "Apakah boleh diurut?",
        a: "Sebaiknya diperiksa dulu. Tekanan atau gerakan paksa dapat memperberat keluhan.",
      },
      {
        q: "Lebih baik berbaring atau bergerak?",
        a: "Istirahat singkat boleh saat nyeri hebat, tetapi tetap bergerak ringan sesuai kemampuan umumnya lebih dianjurkan.",
      },
    ],
  },
  {
    slug: "rehabilitasi-operasi",
    condition: "Rehabilitasi Operasi",
    published: true,
    updatedAt: "2026-12-12",
    title: "Fisioterapi Pascaoperasi di Sukoharjo & Solo | Abiyoga",
    description:
      "Fisioterapi sebelum dan sesudah operasi di Baki, Sukoharjo, dan homecare di Solo dan sekitarnya. Sesuai arahan dokter. Reservasi minimal H-1.",
    heading: "Fisioterapi Sebelum dan Sesudah Operasi",
    intro:
      "Latihan sebelum operasi membantu mempersiapkan tubuh, dan latihan sesudahnya membantu mengembalikan fungsi gerak. Keduanya mengikuti arahan dokter yang mengoperasi.",
    waMessage:
      "Halo Fisioterapi Abiyoga, saya ingin bertanya tentang fisioterapi sebelum atau sesudah operasi. Mohon informasi jadwal yang tersedia.",
    emergency: {
      title: "Setelah operasi, segera hubungi rumah sakit bila",
      signs: [
        "Luka operasi makin merah, bengkak, atau mengeluarkan cairan",
        "Demam",
        "Betis bengkak, hangat, atau nyeri",
        "Sesak napas atau nyeri dada mendadak",
      ],
      action: "Sesak napas atau nyeri dada adalah keadaan darurat: segera ke IGD atau hubungi 119.",
    },
    sections: [
      {
        title: "Sebelum operasi",
        paragraphs: [
          "Bila dianjurkan, latihan sebelum operasi difokuskan pada kekuatan, gerak sendi, serta mengenalkan cara berjalan dengan alat bantu yang mungkin diperlukan nanti.",
        ],
      },
      {
        title: "Sesudah operasi",
        paragraphs: ["Tahapan latihan mengikuti jenis operasi dan batasan dari dokter, umumnya mencakup:"],
        points: [
          "Latihan gerak sendi secara bertahap",
          "Penguatan otot",
          "Latihan berdiri dan berjalan sesuai izin menumpu",
          "Latihan kembali ke aktivitas sehari-hari",
        ],
        todo: "Sebutkan jenis operasi yang benar-benar Anda tangani, misalnya ganti sendi lutut atau patah tulang. Hapus yang tidak ditangani.",
      },
      {
        title: "Yang perlu dibawa",
        points: [
          "Surat kontrol atau resume medis",
          "Hasil rontgen atau pemeriksaan lain",
          "Catatan batasan gerak dan beban dari dokter",
        ],
      },
    ],
    faq: [
      {
        q: "Kapan boleh mulai fisioterapi setelah operasi?",
        a: "Bergantung pada jenis operasi. Ikuti arahan dokter yang mengoperasi.",
      },
      {
        q: "Bisakah dilakukan di rumah?",
        a: "Bisa, untuk lokasi di area layanan homecare, terutama bila pasien masih sulit bepergian.",
      },
      {
        q: "Apakah latihan boleh dilakukan bila luka belum kering?",
        a: "Sebagian latihan bisa dilakukan tanpa mengganggu luka, tetapi harus sesuai izin dokter dan penilaian fisioterapis.",
      },
    ],
  },
];

/** Kondisi yang ditonjolkan di beranda. */
export const FEATURED_CONDITIONS: readonly ConditionPage["condition"][] = [
  "Stroke",
  "Nyeri Punggung Bawah",
  "Frozen Shoulder",
];

/** Pengelompokan di halaman /kondisi. */
export const CONDITION_GROUPS: readonly { title: string; conditions: readonly ConditionPage["condition"][] }[] = [
  { title: "Saraf", conditions: ["Stroke", "Bell's Palsy", "Carpal Tunnel Syndrome", "Ischialgia"] },
  { title: "Sendi dan otot", conditions: ["Frozen Shoulder", "Osteoarthritis Lutut", "Nyeri Leher", "Nyeri Punggung Bawah"] },
  { title: "Sebelum dan sesudah operasi", conditions: ["Rehabilitasi Operasi"] },
];

/** Draf hanya terlihat saat pengembangan. */
export const isVisible = (page: ConditionPage) => page.published || process.env.NODE_ENV !== "production";

export const VISIBLE_CONDITION_PAGES = CONDITION_PAGES.filter(isVisible);

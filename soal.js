// Bank soal. Setiap soal ditulis sendiri berdasarkan buku materi resmi; `hal` adalah halaman tercetak di buku itu.
// Pilihan pertama selalu jawaban benar; aplikasi mengacak urutannya saat ditampilkan.
(function (root) {
  'use strict';
  const SUMBER = {
    nama: 'Buku Teks Ujian Evaluasi Keterampilan Khusus Perawatan Lansia, edisi ke-2, Maret 2025',
    alamat: 'https://www.mhlw.go.jp/content/12000000/001472066.pdf',
  };
  // Susunan resmi: https://www.mhlw.go.jp/content/001706488.pdf (Juni 2026); batas lulus tahun fiskal 2026: https://www.mhlw.go.jp/content/001769575.pdf
  const BAGIAN = [
    { id: 'dasar', nama: 'Dasar perawatan lansia', jepang: '介護の基本', jumlah: 10 },
    { id: 'tubuh', nama: 'Mekanisme mental dan tubuh', jepang: 'こころとからだのしくみ', jumlah: 6 },
    { id: 'komunikasi', nama: 'Keterampilan komunikasi', jepang: 'コミュニケーション技術', jumlah: 4 },
    { id: 'dukungan', nama: 'Dukungan kehidupan', jepang: '生活支援技術', jumlah: 20 },
    { id: 'praktik', nama: 'Soal praktik: menilai tindakan', jepang: '実技試験', jumlah: 5 },
  ];
  const UJIAN = { menit: 60, lulus: 0.6, bagian: BAGIAN };

  const S = [];
  const nomor = {};
  const soal = (bagian, hal, tanya, pilihan, alasan, ...istilah) => {
    nomor[bagian] = (nomor[bagian] || 0) + 1;
    S.push({ id: bagian + String(nomor[bagian]).padStart(2, '0'), bagian, hal, tanya, pilihan, benar: 0, alasan, istilah });
  };
  // Nomor id mengikuti urutan. Tambahkan soal baru di akhir bagiannya; jangan menyisipkan atau menghapus di tengah.

  // ---------- Dasar perawatan lansia ----------
  soal('dasar', 10, 'Apa yang menjadi dasar saat mendukung kehidupan pengguna layanan?',
    ['Cara hidup dan keinginan pengguna sendiri', 'Nilai yang dianut oleh staf perawat', 'Kebiasaan pengguna lain di fasilitas', 'Cara yang paling cepat bagi staf'],
    'Pelaku utama dalam kehidupan adalah pengguna. Perawatan tidak didasarkan pada nilai orang yang merawat, tetapi pada cara hidup dan pola pikir pengguna.', ['利用者', 'りようしゃ', 'pengguna layanan'], ['尊厳', 'そんげん', 'martabat']);
  soal('dasar', 12, 'Manakah penjelasan yang tepat tentang kemandirian dalam perawatan lansia?',
    ['Pengguna memilih dan memutuskan sendiri cara hidupnya', 'Pengguna melakukan semuanya tanpa bantuan siapa pun', 'Pengguna mengikuti semua keputusan yang dibuat staf', 'Pengguna tinggal sendiri dan jauh dari keluarganya'],
    'Kemandirian berarti pengguna memilih bagaimana ia ingin hidup dan membuat keputusan sendiri. Kemandirian meliputi sisi fisik dan mental, jadi orang yang dibantu pun tetap bisa mandiri.', ['自立支援', 'じりつしえん', 'dukungan kemandirian']);
  soal('dasar', 12, 'Penyandang disabilitas dapat hidup normal di masyarakat seperti orang lain, tanpa prasangka. Cara berpikir ini disebut apa?',
    ['Normalisasi', 'Homeostasis', 'Rehabilitasi', 'Observasi'],
    'Normalisasi adalah cara berpikir bahwa penyandang disabilitas juga dapat hidup secara normal, bebas dari prasangka, dan hak asasinya dilindungi.', ['ノーマライゼーション', 'のーまらいぜーしょん', 'normalisasi']);
  soal('dasar', 13, 'Pengguna bisa memilih baju sendiri, tetapi sulit memasukkan lengannya. Apa bantuan yang paling tepat?',
    ['Meminta ia memilih baju, lalu membantu bagian lengannya', 'Memilihkan baju dan memakaikan semuanya supaya cepat', 'Memintanya memakai baju sendiri tanpa dibantu sama sekali', 'Menyuruhnya tetap memakai baju tidur sepanjang hari itu'],
    'Bantuan disesuaikan dengan kemampuan pengguna. Pilihan pengguna dihargai, hal yang bisa ia lakukan tetap ia lakukan, dan staf membantu bagian yang sulit.', ['着替え', 'きがえ', 'berganti pakaian']);
  soal('dasar', 16, 'Teman di luar tempat kerja bertanya tentang penyakit seorang pengguna. Apa yang sebaiknya dilakukan staf perawat?',
    ['Tidak menceritakannya karena itu informasi pribadi', 'Menceritakannya asal nama pengguna tidak disebut', 'Menceritakannya kalau temannya berjanji diam', 'Menulisnya di media sosial untuk teman dekat saja'],
    'Riwayat kesehatan adalah informasi pribadi. Staf tidak boleh membagikannya kepada orang lain atau di media sosial tanpa persetujuan pengguna.', ['個人情報', 'こじんじょうほう', 'informasi pribadi']);
  soal('dasar', 17, 'Manakah tindakan yang termasuk pembatasan fisik?',
    ['Memagari tempat tidur supaya pengguna tidak bisa turun', 'Mengaktifkan rem kursi roda ketika pengguna berhenti', 'Memasang susuran di lorong agar pengguna berpegangan', 'Mendampingi pengguna yang ingin berjalan-jalan'],
    'Memagari tempat tidur sehingga pengguna tidak bisa turun sendiri merampas kebebasannya. Pembatasan fisik dapat menurunkan kemampuan fisik dan memperburuk demensia.', ['身体拘束', 'しんたいこうそく', 'pembatasan fisik']);
  soal('dasar', 18, 'Staf sengaja tidak memberi makan kepada pengguna yang membutuhkan bantuan makan. Kekerasan jenis apakah ini?',
    ['Pengabaian perawatan', 'Kekerasan ekonomi', 'Kekerasan psikis', 'Kekerasan seksual'],
    'Mengabaikan orang yang membutuhkan perawatan, misalnya tidak memberi makan, disebut pengabaian perawatan atau neglect. Ini salah satu dari lima jenis kekerasan.', ['虐待', 'ぎゃくたい', 'kekerasan, perlakuan buruk']);
  soal('dasar', 20, 'Siapa tenaga profesional yang melatih pengguna yang sulit berbicara dan menelan?',
    ['Terapis wicara (ST)', 'Terapis fisik (PT)', 'Terapis okupasi (OT)', 'Ahli diet terdaftar'],
    'Terapis wicara melatih bicara dan menelan. Terapis fisik melatih gerak seperti berjalan, sedangkan terapis okupasi melatih tindakan untuk aktivitas keseharian.', ['言語聴覚士', 'げんごちょうかくし', 'terapis wicara']);
  soal('dasar', 23, 'Bagaimana urutan dasar proses perawatan lansia?',
    ['Penilaian, rencana, pelaksanaan, evaluasi', 'Rencana, penilaian, evaluasi, pelaksanaan', 'Pelaksanaan, rencana, penilaian, evaluasi', 'Evaluasi, pelaksanaan, rencana, penilaian'],
    'Informasi dikumpulkan dan dianalisis dulu, lalu rencana disusun, perawatan dilaksanakan, dan hasilnya dievaluasi.', ['介護過程', 'かいごかてい', 'proses perawatan']);
  soal('dasar', 26, 'Pengguna hampir jatuh saat pindah ke kursi roda karena rem lupa diaktifkan. Apa tindakan yang tepat setelah itu?',
    ['Mencatat kejadian dan memberi tahu seluruh staf', 'Diam saja karena pengguna tidak sampai terluka', 'Meminta pengguna mengingat remnya lain kali', 'Berhenti memakai kursi roda untuk pengguna itu'],
    'Kejadian hampir celaka dicatat, dicari penyebabnya, dan disampaikan kepada seluruh staf supaya tidak terulang. Inilah inti manajemen risiko.', ['記録', 'きろく', 'catatan'], ['事故', 'じこ', 'kecelakaan']);
  soal('dasar', 28, 'Penyakit manakah yang menular lewat udara?',
    ['Tuberkulosis', 'Norovirus', 'Influenza', 'O157'],
    'Tuberkulosis dan campak menular lewat udara. Influenza menular lewat droplet, sedangkan norovirus dan O157 lewat kontak.', ['感染', 'かんせん', 'infeksi, penularan'], ['結核', 'けっかく', 'tuberkulosis']);
  soal('dasar', 29, 'Apa yang harus dilakukan saat membersihkan muntahan pengguna?',
    ['Memakai sarung tangan, lalu mencuci tangan setelahnya', 'Memakai tangan kosong asalkan segera mencuci tangan', 'Memakai sarung tangan bekas pengguna sebelumnya', 'Memakai sarung tangan saja, tanpa perlu cuci tangan'],
    'Dalam kewaspadaan standar, muntahan dianggap berisiko infeksi. Jangan disentuh dengan tangan kosong, selalu pakai sarung tangan, dan cuci tangan setelah perawatan.', ['手袋', 'てぶくろ', 'sarung tangan'], ['手洗い', 'てあらい', 'mencuci tangan']);
  soal('dasar', 30, 'Bagaimana cara yang benar melepas sarung tangan sekali pakai?',
    ['Sisi yang kotor dibalik ke dalam', 'Sisi yang kotor dibiarkan di luar', 'Dicuci dulu supaya bisa dipakai lagi', 'Dilepas setelah merawat semua pengguna'],
    'Sisi kotor dibalik ke dalam sebelum dibuang di tempat yang ditentukan. Sarung tangan diganti setiap perawatan.', ['手袋', 'てぶくろ', 'sarung tangan']);
  soal('dasar', 37, 'Manakah penggunaan mekanika tubuh yang tepat saat memindahkan pengguna di tempat tidur?',
    ['Menarik pengguna ke arah staf, bukan mendorongnya', 'Berdiri dengan kedua kaki rapat supaya lebih kuat', 'Mengangkat dengan otot punggung, lutut tetap lurus', 'Berdiri agak jauh supaya gerakannya lebih leluasa'],
    'Menarik memperkecil gesekan. Selain itu, lebarkan kaki, rendahkan pusat berat, mendekat ke pengguna, dan gunakan otot besar seperti paha.', ['ボディメカニクス', 'ぼでぃめかにくす', 'mekanika tubuh'], ['腰痛', 'ようつう', 'sakit pinggang']);

  // ---------- Mekanisme mental dan tubuh ----------
  soal('tubuh', 45, 'Dalam hierarki kebutuhan Maslow, kebutuhan manakah yang berada di tingkat paling dasar?',
    ['Kebutuhan makan, minum, dan tidur', 'Kebutuhan melindungi diri sendiri', 'Kebutuhan diakui oleh orang lain', 'Kebutuhan mengembangkan potensi'],
    'Tingkat pertama adalah kebutuhan fisiologis, yaitu makan, minum, dan tidur. Di atasnya ada rasa aman, rasa memiliki, penghargaan, dan aktualisasi diri.', ['欲求', 'よっきゅう', 'kebutuhan, keinginan']);
  soal('tubuh', 47, 'Di mana suhu tubuh pengguna yang lumpuh separuh badan diukur?',
    ['Di ketiak sisi yang tidak lumpuh', 'Di ketiak sisi yang lumpuh', 'Di telapak tangan yang lumpuh', 'Di ketiak mana saja, sama saja'],
    'Untuk pengguna yang lumpuh, suhu diukur pada sisi yang tidak lumpuh. Ujung termometer diletakkan di ketiak dan ketiak dirapatkan.', ['体温', 'たいおん', 'suhu tubuh'], ['健側', 'けんそく', 'sisi sehat']);
  soal('tubuh', 48, 'Bibir dan kuku pengguna membiru, dan ia tampak sulit bernapas. Apa nama kondisi kebiruan ini?',
    ['Sianosis', 'Edema', 'Dekubitus', 'Pruritus'],
    'Saat kesulitan bernapas parah, warna bibir dan kuku membiru. Kondisi ini disebut sianosis. Edema adalah pembengkakan, dan pruritus adalah rasa gatal.', ['チアノーゼ', 'ちあのーぜ', 'sianosis'], ['呼吸', 'こきゅう', 'pernapasan']);
  soal('tubuh', 70, 'Manakah perubahan yang lazim terjadi pada tubuh karena penuaan?',
    ['Bunyi bernada tinggi menjadi sulit didengar', 'Bidang pandang menjadi semakin luas', 'Gerakan usus menjadi semakin aktif', 'Kemampuan menelan menjadi lebih kuat'],
    'Pendengaran menurun, terutama untuk bunyi tinggi. Bidang pandang menyempit, gerakan usus berkurang, dan kekuatan menelan menurun.', ['老化', 'ろうか', 'penuaan']);
  soal('tubuh', 71, 'Manakah gejala yang sesuai dengan dehidrasi?',
    ['Mulut kering dan volume urine berkurang', 'Berat badan naik dan kaki membengkak', 'Denyut nadi melambat dan urine bertambah', 'Kulit lembap dan suhu tubuh menurun'],
    'Pada dehidrasi, bibir, mulut, dan kulit kering, urine berkurang, denyut nadi lebih cepat, dan suhu tubuh meningkat. Berikan cairan; kalau parah, pengguna perlu diperiksa di rumah sakit atau klinik.', ['脱水', 'だっすい', 'dehidrasi'], ['水分補給', 'すいぶんほきゅう', 'pemberian cairan']);
  soal('tubuh', 77, 'Apa penyebab pneumonia aspirasi?',
    ['Bakteri masuk ke saluran napas bersama makanan', 'Makanan masuk ke lambung dalam jumlah banyak', 'Pembuluh darah di dalam paru-paru tersumbat', 'Kadar gula di dalam darah naik terlalu tinggi'],
    'Pneumonia aspirasi terjadi karena bakteri masuk ke trakea atau bronkus bersama makanan dan air liur. Postur makan dan perawatan mulut membantu mencegahnya.', ['誤嚥性肺炎', 'ごえんせいはいえん', 'pneumonia aspirasi']);
  soal('tubuh', 79, 'Manakah penjelasan yang tepat tentang osteoporosis?',
    ['Tulang rapuh sehingga mudah patah saat jatuh', 'Penyakit ini lebih sering dialami oleh pria', 'Berjemur dan berolahraga harus dihindari', 'Penyebabnya adalah terlalu banyak kalsium'],
    'Osteoporosis membuat massa tulang berkurang. Wanita lebih rentan karena hormon estrogen menurun. Asupan kalsium, olahraga, dan berjemur dianjurkan.', ['骨粗鬆症', 'こつそしょうしょう', 'osteoporosis'], ['骨折', 'こっせつ', 'patah tulang']);
  soal('tubuh', 90, 'Manakah ciri lupa pada demensia, bukan lupa karena penuaan biasa?',
    ['Melupakan seluruh kejadian yang dialami', 'Melupakan sebagian kejadian yang dialami', 'Menyadari bahwa dirinya sedang lupa', 'Tidak kesulitan dalam aktivitas hidup'],
    'Pada demensia, seluruh pengalaman terlupakan, orangnya tidak sadar bahwa ia lupa, dan kehidupan sehari-harinya terganggu.', ['認知症', 'にんちしょう', 'demensia'], ['物忘れ', 'ものわすれ', 'lupa']);
  soal('tubuh', 94, 'Pengguna dengan demensia tidak tahu sekarang jam berapa dan ia berada di mana. Gejala apakah ini?',
    ['Disorientasi', 'Halusinasi', 'Delusi', 'Afasia'],
    'Disorientasi adalah gangguan mengenali waktu, tempat, dan orang. Ini termasuk gejala inti demensia.', ['見当識障害', 'けんとうしきしょうがい', 'disorientasi']);

  // ---------- Komunikasi ----------
  soal('komunikasi', 101, 'Apa yang dimaksud dengan menyimak secara aktif?',
    ['Mendengarkan dengan penuh perhatian dan akurat', 'Memberi nasihat sebelum pengguna selesai bicara', 'Mendengarkan sambil mengerjakan tugas yang lain', 'Mengganti topik supaya percakapan tidak berhenti'],
    'Menyimak berarti mendengarkan dengan penuh perhatian dan akurat, dengan sikap yang menunjukkan minat pada pembicaraan.', ['傾聴', 'けいちょう', 'menyimak']);
  soal('komunikasi', 103, 'Manakah contoh pertanyaan terbuka?',
    ['Ibu ingin melakukan apa hari ini?', 'Apakah Ibu sudah makan siang?', 'Ibu mau minum teh atau kopi?', 'Apakah kaki Ibu masih sakit?'],
    'Pertanyaan terbuka bisa dijawab dengan bebas. Pertanyaan yang cukup dijawab "ya", "tidak", "A", atau "B" adalah pertanyaan tertutup.', ['質問', 'しつもん', 'pertanyaan']);
  soal('komunikasi', 108, 'Bagaimana cara menyapa pengguna dengan gangguan penglihatan?',
    ['Memanggil namanya dulu, lalu menyebut nama sendiri', 'Menyentuh bahunya dari belakang tanpa berkata apa-apa', 'Melambaikan tangan di depannya sampai ia menoleh', 'Menunggu di dekatnya sampai ia mulai berbicara'],
    'Disentuh tanpa suara akan mengejutkan pengguna. Panggil namanya supaya ia tahu sedang diajak bicara, dan sebutkan juga nama Anda.', ['視覚障害', 'しかくしょうがい', 'gangguan penglihatan'], ['声かけ', 'こえかけ', 'menyapa, memberi tahu lewat suara']);
  soal('komunikasi', 110, 'Bagaimana cara berbicara dengan pengguna yang mengalami gangguan pendengaran?',
    ['Dari depan, perlahan, dan dengan jelas', 'Dari samping, cepat, dan sangat keras', 'Dari belakang, dekat dengan telinganya', 'Dari jauh, di ruangan yang ramai orang'],
    'Dari depan, pengguna bisa melihat wajah dan gerak bibir. Bicaralah perlahan dan jelas di tempat tenang, dan jangan lebih keras dari yang diperlukan.', ['聴覚障害', 'ちょうかくしょうがい', 'gangguan pendengaran']);
  soal('komunikasi', 112, 'Cara manakah yang tepat untuk berkomunikasi dengan pengguna yang mengidap afasia?',
    ['Bertanya dengan kalimat yang dijawab ya atau tidak', 'Memperbaiki setiap kata yang salah ia ucapkan', 'Berbicara dengan kalimat panjang yang lengkap', 'Memintanya menulis semua yang ingin ia katakan'],
    'Afasia mengganggu mendengar, berbicara, membaca, dan menulis. Gunakan kalimat pendek, pertanyaan ya atau tidak, serta gambar dan gerakan. Kesalahan kecil tidak perlu ditunjukkan.', ['失語症', 'しつごしょう', 'afasia']);
  soal('komunikasi', 118, 'Bagaimana cara melapor yang tepat ketika pengguna terjatuh?',
    ['Segera melapor, dan memisahkan fakta dari pendapat', 'Melapor saat pergantian tugas supaya tidak mengganggu', 'Melapor hanya kalau pengguna mengeluh kesakitan', 'Menulis pendapat sendiri dulu, lalu melapor besoknya'],
    'Kecelakaan adalah keadaan darurat, jadi segera dilaporkan. Sampaikan dengan singkat dan bedakan fakta dari penilaian sendiri.', ['報告', 'ほうこく', 'laporan'], ['転倒', 'てんとう', 'terjatuh']);

  // ---------- Dukungan kehidupan ----------
  soal('dukungan', 121, 'Manakah yang termasuk IADL, bukan ADL?',
    ['Mengelola uang', 'Berpakaian', 'Makan', 'Mandi'],
    'IADL mencakup mengelola uang, belanja, mencuci pakaian, naik transportasi, dan memakai alat komunikasi. Makan, berpakaian, dan mandi termasuk ADL.', ['日常生活動作', 'にちじょうせいかつどうさ', 'aktivitas kehidupan sehari-hari (ADL)']);
  soal('dukungan', 127, 'Manakah cara yang tepat untuk mencegah dekubitus atau luka baring?',
    ['Mengubah posisi pengguna secara berkala', 'Membiarkan pengguna diam di satu posisi', 'Mengurangi makan supaya badannya ringan', 'Membiarkan seprai kusut supaya tidak licin'],
    'Dekubitus terjadi karena sirkulasi terganggu akibat lama berbaring. Ubah posisi secara berkala, bangun dari tempat tidur bila bisa, cukup gizi, dan hindari seprai kusut.', ['褥瘡', 'じょくそう', 'luka baring'], ['体位変換', 'たいいへんかん', 'mengubah posisi']);
  soal('dukungan', 127, 'Saat membantu berganti pakaian, staf melihat kulit di area sakral pengguna kemerahan. Apa yang harus dilakukan?',
    ['Melaporkannya kepada tenaga kesehatan', 'Menunggu sampai kulitnya terluka dulu', 'Mengobatinya sendiri dengan salep', 'Menggosoknya supaya darahnya lancar'],
    'Kemerahan bisa menjadi tanda awal dekubitus. Laporkan kepada tenaga kesehatan. Staf perawat pada umumnya tidak boleh melakukan tindakan medis sendiri.', ['発赤', 'ほっせき', 'kemerahan pada kulit'], ['仙骨部', 'せんこつぶ', 'area sakral']);
  soal('dukungan', 129, 'Apa yang harus dilakukan pertama kali sebelum memberikan perawatan pada tubuh pengguna?',
    ['Memeriksa kondisi fisik pengguna', 'Menurunkan tempat tidur ke lantai', 'Mengangkat tubuh pengguna segera', 'Menyelesaikan catatan perawatan'],
    'Kondisi fisik selalu diperiksa dulu. Setelah itu jelaskan tujuan dan isi perawatan, minta persetujuan, lalu atur tinggi tempat tidur.', ['体調', 'たいちょう', 'kondisi badan'], ['同意', 'どうい', 'persetujuan']);
  soal('dukungan', 134, 'Bagaimana urutan berjalan 3 gerakan dengan tongkat bagi pengguna yang lumpuh separuh badan?',
    ['Tongkat, kaki sakit, kaki sehat', 'Tongkat, kaki sehat, kaki sakit', 'Kaki sakit, tongkat, kaki sehat', 'Kaki sehat, kaki sakit, tongkat'],
    'Setelah tongkat, kaki sakit melangkah dulu karena tubuh perlu ditopang sisi sehat yang stabil saat mulai melangkah.', ['杖', 'つえ', 'tongkat'], ['片麻痺', 'かたまひ', 'lumpuh separuh badan'], ['患側', 'かんそく', 'sisi sakit']);
  soal('dukungan', 135, 'Pengguna yang lumpuh separuh badan akan naik tangga dengan tongkat. Bagaimana urutannya?',
    ['Tongkat, kaki sehat, kaki sakit', 'Tongkat, kaki sakit, kaki sehat', 'Kaki sakit, kaki sehat, tongkat', 'Kaki sehat, tongkat, kaki sakit'],
    'Saat naik, kaki sehat melangkah setelah tongkat. Saat turun kebalikannya: tongkat, kaki sakit, lalu kaki sehat.', ['階段', 'かいだん', 'tangga'], ['健側', 'けんそく', 'sisi sehat']);
  soal('dukungan', 137, 'Di mana kursi roda diletakkan saat pengguna yang lumpuh separuh badan akan pindah dari tempat tidur?',
    ['Di sisi sehat, dengan rem aktif', 'Di sisi sakit, dengan rem aktif', 'Di sisi sehat, dengan rem lepas', 'Di sisi sakit, dengan rem lepas'],
    'Pengguna dengan lumpuh separuh badan berpindah ke arah sisi sehat dulu, jadi kursi roda diletakkan di sisi itu dan remnya diaktifkan.', ['車いす', 'くるまいす', 'kursi roda'], ['移乗', 'いじょう', 'berpindah tempat, misalnya ke kursi roda']);
  soal('dukungan', 137, 'Apa yang perlu diperiksa sebelum memakai kursi roda?',
    ['Tekanan ban dan kondisi rem', 'Warna dudukan dan sandaran', 'Berat badan pengguna hari itu', 'Nama pembuat kursi rodanya'],
    'Kalau tekanan ban rendah, rem tidak bekerja dengan benar dan berbahaya. Periksa keduanya sebelum dipakai.', ['ブレーキ', 'ぶれーき', 'rem'], ['点検', 'てんけん', 'pemeriksaan alat']);
  soal('dukungan', 145, 'Pada fase apa makanan dikunyah dan dicampur air liur sampai menjadi gumpalan?',
    ['Fase persiapan', 'Fase pendahuluan', 'Fase faring', 'Fase esofagus'],
    'Fase persiapan adalah mengunyah dan membentuk gumpalan makanan. Fase pendahuluan adalah mengenali makanan, dan pada fase faring terjadi refleks menelan.', ['咀嚼', 'そしゃく', 'mengunyah'], ['嚥下', 'えんげ', 'menelan']);
  soal('dukungan', 146, 'Bagaimana postur makan yang benar di kursi?',
    ['Badan sedikit condong ke depan, dagu ditarik', 'Badan bersandar ke belakang, dagu diangkat', 'Badan tegak lurus, kedua kaki menggantung', 'Badan miring ke samping, kepala menengadah'],
    'Telapak kaki menyentuh lantai, badan sedikit condong ke depan, dan dagu ditarik. Dagu yang terangkat membuat orang mudah salah menelan.', ['姿勢', 'しせい', 'postur'], ['誤嚥', 'ごえん', 'aspirasi, salah menelan']);
  soal('dukungan', 150, 'Dari mana makanan disuapkan kepada pengguna yang lumpuh separuh badan?',
    ['Dari sudut mulut sisi sehat', 'Dari sudut mulut sisi sakit', 'Dari atas, ke tengah mulut', 'Dari sisi mana pun boleh saja'],
    'Makanan disuapkan dari sudut mulut sisi sehat. Sendok ditarik mendatar supaya dagu pengguna tidak ikut terangkat.', ['食事介助', 'しょくじかいじょ', 'bantuan makan']);
  soal('dukungan', 151, 'Apa yang dianjurkan setelah pengguna selesai makan untuk mencegah pneumonia aspirasi?',
    ['Tetap duduk selama sekitar 30 menit', 'Segera berbaring supaya bisa istirahat', 'Langsung mandi air hangat berendam', 'Langsung berolahraga selama 30 menit'],
    'Setelah makan dan perawatan mulut, pengguna diminta tetap duduk sekitar 30 menit.', ['誤嚥性肺炎', 'ごえんせいはいえん', 'pneumonia aspirasi']);
  soal('dukungan', 151, 'Bagaimana cara memberi tahu letak makanan kepada pengguna dengan gangguan penglihatan?',
    ['Memakai posisi angka pada jam', 'Mengatakan "di sana" dan "di sini"', 'Menunjuk makanannya dengan jari', 'Membiarkannya mencari sendiri'],
    'Letak makanan dijelaskan seperti angka pada jam, misalnya "sumpit ada di posisi pukul 6". Jelaskan juga makanan yang panas atau dingin.', ['クロックポジション', 'くろっくぽじしょん', 'metode posisi jam']);
  soal('dukungan', 155, 'Berapa volume urine normal orang dewasa dalam sehari menurut buku materi?',
    ['1.000 sampai 1.500 ml', '300 sampai 500 ml', '2.000 sampai 3.000 ml', '3.500 sampai 4.500 ml'],
    'Volume normal 1.000 sampai 1.500 ml per hari. Sekitar 300 sampai 500 ml disebut oliguria, dan 2.000 sampai 3.000 ml disebut poliuria.', ['尿', 'にょう', 'urine']);
  soal('dukungan', 157, 'Pengguna masih merasakan ingin buang air, tetapi tidak sempat ke toilet pada malam hari. Alat apa yang cocok?',
    ['Toilet portabel', 'Popok sekali pakai', 'Kantong stoma', 'Lembaran kedap air'],
    'Toilet portabel cocok bagi orang yang masih merasakan keinginan buang air tetapi tidak bisa ke toilet, misalnya pada malam hari. Popok untuk yang tidak menyadari keluarnya urine atau feses.', ['ポータブルトイレ', 'ぽーたぶるといれ', 'toilet portabel']);
  soal('dukungan', 158, 'Pengguna mengompol sedikit setiap kali batuk atau bersin. Jenis inkontinensia apakah ini?',
    ['Inkontinensia stres', 'Inkontinensia urgensi', 'Inkontinensia luapan', 'Inkontinensia refleks'],
    'Inkontinensia stres terjadi saat perut mendapat tekanan, misalnya ketika batuk atau bersin. Pada inkontinensia urgensi, orang tidak sempat mencapai toilet.', ['失禁', 'しっきん', 'inkontinensia, mengompol'], ['咳', 'せき', 'batuk']);
  soal('dukungan', 159, 'Manakah dukungan yang tepat bagi pengguna yang sering konstipasi?',
    ['Menambah serat, cairan, dan olahraga', 'Mengurangi minum supaya tidak mual', 'Memintanya menahan sampai besok pagi', 'Menyarankan tidur sepanjang hari'],
    'Biasakan buang air teratur, jaga cairan tubuh, perbanyak serat, dan masukkan olahraga. Kalau tidak membaik, laporkan kepada tenaga medis.', ['便秘', 'べんぴ', 'konstipasi, sembelit']);
  soal('dukungan', 159, 'Apa yang paling perlu diwaspadai saat pengguna mengalami diare?',
    ['Dehidrasi karena kehilangan cairan', 'Berat badan yang cepat bertambah', 'Tulang yang menjadi lebih rapuh', 'Pendengaran yang makin menurun'],
    'Diare membuat tubuh kehilangan banyak air. Beri minum bila pengguna bisa menelan, bersihkan area anus, dan laporkan diare akut karena bisa jadi penyakit menular.', ['下痢', 'げり', 'diare'], ['脱水', 'だっすい', 'dehidrasi']);
  soal('dukungan', 172, 'Bagaimana urutan berganti pakaian bagi pengguna yang lumpuh separuh badan?',
    ['Lepas dari sisi sehat, pakai dari sisi sakit', 'Lepas dari sisi sakit, pakai dari sisi sehat', 'Lepas dan pakai dari sisi sehat dulu', 'Lepas dan pakai dari sisi sakit dulu'],
    'Sisi sehat bisa bergerak lebih luas, jadi dilepas lebih dulu dan dipakai belakangan. Dengan begitu beban pada sisi sakit berkurang.', ['脱健着患', 'だっけんちゃっかん', 'lepas dari sisi sehat, pakai dari sisi sakit']);
  soal('dukungan', 181, 'Kapan waktu yang baik untuk memotong kuku pengguna?',
    ['Setelah mandi, saat kuku melunak', 'Sebelum mandi, saat kuku kering', 'Tengah malam, saat ia tertidur', 'Saat makan, supaya tidak bosan'],
    'Kuku melunak setelah mandi sehingga lebih mudah dipotong. Periksa juga kuku dan kulit di sekitarnya, dan laporkan kalau ada kelainan.', ['爪切り', 'つめきり', 'memotong kuku']);
  soal('dukungan', 184, 'Bagaimana cara menyimpan gigi palsu yang sudah dibersihkan?',
    ['Direndam dalam wadah berisi air', 'Dibungkus dengan tisu yang kering', 'Dijemur di bawah sinar matahari', 'Dibiarkan terpasang di dalam mulut'],
    'Gigi palsu bisa retak kalau kering, jadi disimpan dalam air atau cairan pembersih gigi palsu. Setelah makan, gigi palsu dilepas dan dibersihkan.', ['義歯', 'ぎし', 'gigi palsu'], ['口腔ケア', 'こうくうけあ', 'perawatan rongga mulut']);
  soal('dukungan', 189, 'Apa yang dilakukan untuk mencegah kejutan panas saat mandi?',
    ['Memperkecil beda suhu ruang ganti dan kamar mandi', 'Membuat kamar mandi jauh lebih dingin dari ruang ganti', 'Memakai air yang sangat panas sejak awal', 'Membuka jendela lebar-lebar saat pengguna mandi'],
    'Kejutan panas adalah dampak buruk akibat perbedaan suhu yang mendadak. Karena itu suhu ruang ganti dan kamar mandi dibuat hampir sama.', ['入浴', 'にゅうよく', 'mandi berendam'], ['ヒートショック', 'ひーとしょっく', 'kejutan panas']);
  soal('dukungan', 195, 'Bagaimana arah menyeka area genital wanita?',
    ['Dari uretra ke arah anus', 'Dari anus ke arah uretra', 'Memutar beberapa kali', 'Bolak-balik dua arah'],
    'Penyekaan dilakukan dari uretra ke anus untuk mencegah infeksi. Jangan menyeka berulang kali dengan permukaan kain yang sama.', ['清潔', 'せいけつ', 'kebersihan'], ['陰部洗浄', 'いんぶせんじょう', 'membersihkan area genital']);

  // ---------- Soal praktik (ujian asli memakai foto; di sini berupa situasi tertulis) ----------
  soal('praktik', 133, 'Pengguna lumpuh sisi kiri akan berdiri dari duduk di tepi tempat tidur. Di mana posisi staf dan apa yang ditopang?',
    ['Di sisi kiri, menopang lutut kirinya', 'Di sisi kanan, menopang lutut kanannya', 'Di belakangnya, mendorong punggungnya', 'Di depannya, menarik kedua tangannya'],
    'Staf berada di sisi sakit, yaitu kiri, dan menopang lutut sisi itu supaya tidak tiba-tiba tertekuk. Pengguna berdiri sambil mencondongkan badan ke depan.', ['膝折れ', 'ひざおれ', 'lutut tiba-tiba tertekuk'], ['立ち上がり', 'たちあがり', 'bangkit berdiri']);
  soal('praktik', 135, 'Pengguna turun tangga dengan tongkat. Di mana staf berdiri?',
    ['Satu langkah di bawah, di depan pengguna', 'Satu langkah di atas, di belakang pengguna', 'Tepat di samping, pada anak tangga yang sama', 'Di ujung bawah tangga, menunggu pengguna'],
    'Saat turun, pengguna bisa jatuh ke depan. Karena itu staf berada satu langkah di bawah, di depannya. Saat naik, staf juga di bawah, yaitu di belakang pengguna.', ['階段', 'かいだん', 'tangga']);
  soal('praktik', 142, 'Staf mendorong kursi roda menuruni lereng yang curam. Cara manakah yang benar?',
    ['Kursi roda menghadap ke belakang, turun perlahan', 'Kursi roda menghadap ke depan, turun dengan cepat', 'Kursi roda menghadap ke samping, turun bertahap', 'Kursi roda menghadap ke depan, pegangan dilepas'],
    'Kursi roda dihadapkan ke belakang supaya pengguna tidak merosot jatuh. Staf menjelaskan dulu kepada pengguna dan memastikan bagian belakangnya aman.', ['坂道', 'さかみち', 'jalan menanjak atau menurun']);
  soal('praktik', 150, 'Staf menyuapi pengguna sambil berdiri di sampingnya. Mengapa cara ini salah?',
    ['Dagu pengguna terangkat dan mudah tersedak', 'Makanannya menjadi lebih cepat dingin', 'Pengguna makan lebih lambat dari biasanya', 'Staf tidak bisa membaca daftar makanan'],
    'Kalau staf berdiri, pengguna menengadah sehingga mudah terjadi aspirasi. Staf sebaiknya duduk dan sejajar dengan mata pengguna.', ['誤嚥', 'ごえん', 'aspirasi, salah menelan'], ['目線', 'めせん', 'arah pandang mata']);
  soal('praktik', 163, 'Pengguna yang bisa duduk stabil sudah berada di dudukan toilet. Apa tindakan staf berikutnya?',
    ['Keluar, menutup pintu, dan menunggu isyarat', 'Tetap di dalam sambil mengamati dari dekat', 'Keluar dan membiarkan pintunya terbuka', 'Pergi mengerjakan tugas untuk pengguna lain'],
    'Setelah memastikan duduknya stabil, staf keluar dan menutup pintu demi privasi. Staf masuk lagi ketika pengguna memberi isyarat sudah selesai.', ['排泄', 'はいせつ', 'buang air'], ['羞恥心', 'しゅうちしん', 'rasa malu']);
  soal('praktik', 191, 'Pengguna yang lumpuh sisi kanan akan disiram air pancuran. Cara manakah yang benar?',
    ['Memeriksa suhu air, lalu mulai dari ujung jari sisi kiri', 'Memeriksa suhu air, lalu mulai dari ujung jari sisi kanan', 'Langsung menyiram dada supaya badannya cepat hangat', 'Menyiram kepala dulu, lalu bertanya apakah airnya panas'],
    'Staf memeriksa suhu air dengan tangannya, lalu pengguna ikut memeriksa. Air disiramkan dari ujung jari sisi sehat, di sini sisi kiri, lalu perlahan ke seluruh tubuh.', ['シャワー', 'しゃわー', 'pancuran'], ['湯温', 'ゆおん', 'suhu air hangat']);
  soal('praktik', 192, 'Pengguna akan keluar dari bak mandi. Apa yang perlu diperhatikan staf?',
    ['Pusing karena bangkit terlalu mendadak', 'Nafsu makan yang hilang setelah mandi', 'Kuku yang mengeras karena air hangat', 'Suhu tubuh yang langsung naik tinggi'],
    'Bangkit mendadak dari bak mandi bisa menyebabkan hipotensi ortostatik, yaitu tekanan darah turun saat berdiri. Minta pengguna bangkit perlahan dan amati kondisinya.', ['起立性低血圧', 'きりつせいていけつあつ', 'hipotensi ortostatik'], ['浴槽', 'よくそう', 'bak mandi']);

  root.SUMBER = SUMBER; root.BAGIAN = BAGIAN; root.UJIAN = UJIAN; root.SOAL = S;
})(typeof module !== 'undefined' ? module.exports : window);

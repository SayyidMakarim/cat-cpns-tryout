export const SKD_META = {
  id: "skd-full-1",
  name: "Simulasi SKD CPNS (Paket Lengkap)",
  // Waktu total menit (standar 100 menit)
  durationMinutes: 100,
  sections: [
    { key: "TWK", name: "Tes Wawasan Kebangsaan (TWK)", pass: 65, correct: 5, wrong: 0, blank: 0 },
    { key: "TIU", name: "Tes Intelegensia Umum (TIU)", pass: 80, correct: 5, wrong: 0, blank: 0 },
    // TKP: skor 1-5 per soal, tidak ada salah/benar
    { key: "TKP", name: "Tes Karakteristik Pribadi (TKP)", pass: 166, min: 1, max: 5 },
  ],
};

// Soal latihan disusun mengikuti kisi-kisi SKD CPNS (TWK, TIU, TKP).
// Bukan reproduksi soal ujian BKN. Struktur: {id,section,question,options:[{key,text,score?}], answer?, explanation?}
export const SKD_QUESTIONS = [
  // ================= TWK (30 soal) =================
  { id:"TWK-1", section:"TWK", question:"Pancasila sebagai dasar negara Indonesia disahkan pada tanggal ...", options:[
    {key:"A",text:"17 Agustus 1945"},{key:"B",text:"18 Agustus 1945"},{key:"C",text:"1 Juni 1945"},{key:"D",text:"22 Juni 1945"},{key:"E",text:"29 Mei 1945"}],
    answer:"B", explanation:"Pancasila sebagai dasar negara disahkan PPKI pada 18 Agustus 1945."},
  { id:"TWK-2", section:"TWK", question:"Tokoh yang mengusulkan nama 'Pancasila' pada sidang BPUPKI adalah ...", options:[
    {key:"A",text:"Moh. Hatta"},{key:"B",text:"Soepomo"},{key:"C",text:"Ir. Soekarno"},{key:"D",text:"Moh. Yamin"},{key:"E",text:"Radjiman Wedyodiningrat"}],
    answer:"C", explanation:"Ir. Soekarno mengusulkan nama Pancasila pada 1 Juni 1945."},
  { id:"TWK-3", section:"TWK", question:"Sila ke-3 Pancasila dilambangkan dengan ...", options:[
    {key:"A",text:"Bintang"},{key:"B",text:"Rantai"},{key:"C",text:"Pohon beringin"},{key:"D",text:"Kepala banteng"},{key:"E",text:"Padi dan kapas"}],
    answer:"C", explanation:"Sila ke-3 (Persatuan Indonesia) dilambangkan pohon beringin."},
  { id:"TWK-4", section:"TWK", question:"UUD 1945 telah mengalami amandemen sebanyak ... kali.", options:[
    {key:"A",text:"2"},{key:"B",text:"3"},{key:"C",text:"4"},{key:"D",text:"5"},{key:"E",text:"6"}],
    answer:"C", explanation:"Amandemen UUD 1945 dilakukan 4 kali (1999-2002)."},
  { id:"TWK-5", section:"TWK", question:"Lembaga yang berwenang menguji undang-undang terhadap UUD adalah ...", options:[
    {key:"A",text:"Mahkamah Agung"},{key:"B",text:"Mahkamah Konstitusi"},{key:"C",text:"DPR"},{key:"D",text:"MPR"},{key:"E",text:"BPK"}],
    answer:"B", explanation:"MK berwenang menguji UU terhadap UUD (judicial review)."},
  { id:"TWK-6", section:"TWK", question:"Semboyan Bhinneka Tunggal Ika berasal dari kitab ...", options:[
    {key:"A",text:"Negarakertagama"},{key:"B",text:"Sutasoma"},{key:"C",text:"Arjunawiwaha"},{key:"D",text:"Pararaton"},{key:"E",text:"Bharatayudha"}],
    answer:"B", explanation:"Berasal dari Kitab Sutasoma karya Mpu Tantular."},
  { id:"TWK-7", section:"TWK", question:"Sistem pemerintahan Indonesia menurut UUD 1945 adalah ...", options:[
    {key:"A",text:"Parlementer"},{key:"B",text:"Presidensial"},{key:"C",text:"Monarki konstitusional"},{key:"D",text:"Federal"},{key:"E",text:"Konfederasi"}],
    answer:"B", explanation:"Indonesia menganut sistem presidensial."},
  { id:"TWK-8", section:"TWK", question:"Tujuan negara Indonesia tercantum dalam Pembukaan UUD 1945 alinea ke-...", options:[
    {key:"A",text:"1"},{key:"B",text:"2"},{key:"C",text:"3"},{key:"D",text:"4"},{key:"E",text:"5"}],
    answer:"D", explanation:"Tujuan negara ada pada alinea ke-4 Pembukaan UUD 1945."},
  { id:"TWK-9", section:"TWK", question:"Berikut yang BUKAN merupakan nilai BerAKHLAK ASN adalah ...", options:[
    {key:"A",text:"Berorientasi Pelayanan"},{key:"B",text:"Akuntabel"},{key:"C",text:"Harmonis"},{key:"D",text:"Individualis"},{key:"E",text:"Kolaboratif"}],
    answer:"D", explanation:"BerAKHLAK: Berorientasi Pelayanan, Akuntabel, Kompeten, Harmonis, Loyal, Adaptif, Kolaboratif."},
  { id:"TWK-10", section:"TWK", question:"Bela negara bagi ASN dapat diwujudkan terutama melalui ...", options:[
    {key:"A",text:"Mengutamakan kepentingan pribadi"},{key:"B",text:"Memberikan pelayanan publik yang profesional"},{key:"C",text:"Menghindari tugas tambahan"},{key:"D",text:"Menolak perubahan kebijakan"},{key:"E",text:"Membatasi kerja sama"}],
    answer:"B", explanation:"Bela negara ASN diwujudkan lewat pelayanan profesional, disiplin, dan loyal."},
  { id:"TWK-11", section:"TWK", question:"Rumusan sila pertama dalam Piagam Jakarta akhirnya diubah menjadi ...", options:[
    {key:"A",text:"Ketuhanan Yang Maha Esa"},{key:"B",text:"Ketuhanan dengan kewajiban menjalankan syariat Islam bagi pemeluknya"},{key:"C",text:"Persatuan Indonesia"},{key:"D",text:"Kemanusiaan yang adil dan beradab"},{key:"E",text:"Keadilan sosial bagi seluruh rakyat Indonesia"}],
    answer:"A", explanation:"Sila pertama diubah menjadi Ketuhanan Yang Maha Esa agar mencakup seluruh agama."},
  { id:"TWK-12", section:"TWK", question:"Lembaga yang bersama Presiden membentuk undang-undang adalah ...", options:[
    {key:"A",text:"Dewan Perwakilan Rakyat"},{key:"B",text:"Majelis Permusyawaratan Rakyat"},{key:"C",text:"Dewan Perwakilan Daerah"},{key:"D",text:"Mahkamah Konstitusi"},{key:"E",text:"Mahkamah Agung"}],
    answer:"A", explanation:"Pasal 20 UUD 1945: DPR bersama Presiden membentuk undang-undang."},
  { id:"TWK-13", section:"TWK", question:"Keanggotaan Majelis Permusyawaratan Rakyat terdiri atas ...", options:[
    {key:"A",text:"DPR dan Presiden"},{key:"B",text:"DPR dan DPD"},{key:"C",text:"DPR dan BPK"},{key:"D",text:"DPD dan BPK"},{key:"E",text:"DPR dan Mahkamah Agung"}],
    answer:"B", explanation:"MPR terdiri atas anggota DPR dan anggota DPD."},
  { id:"TWK-14", section:"TWK", question:"Berdasarkan Pasal 1 ayat (1) UUD 1945, Negara Indonesia ialah ...", options:[
    {key:"A",text:"Negara kesatuan yang berbentuk Republik"},{key:"B",text:"Negara serikat yang berbentuk Republik"},{key:"C",text:"Negara federasi yang berbentuk Monarki"},{key:"D",text:"Negara konfederasi"},{key:"E",text:"Negara kesatuan yang berbentuk Monarki"}],
    answer:"A", explanation:"Pasal 1 ayat (1): Negara Indonesia ialah Negara Kesatuan yang berbentuk Republik."},
  { id:"TWK-15", section:"TWK", question:"Sila ke-4 Pancasila dilambangkan dengan ...", options:[
    {key:"A",text:"Bintang"},{key:"B",text:"Rantai"},{key:"C",text:"Pohon beringin"},{key:"D",text:"Kepala banteng"},{key:"E",text:"Padi dan kapas"}],
    answer:"D", explanation:"Sila ke-4 (Kerakyatan yang dipimpin oleh hikmat kebijaksanaan dalam permusyawaratan/perwakilan) dilambangkan kepala banteng."},
  { id:"TWK-16", section:"TWK", question:"Semboyan Bhinneka Tunggal Ika tertulis pada ...", options:[
    {key:"A",text:"Perisai Garuda"},{key:"B",text:"Ekor Garuda"},{key:"C",text:"Pita yang dicengkeram kaki Garuda"},{key:"D",text:"Kepala Garuda"},{key:"E",text:"Sayap Garuda"}],
    answer:"C", explanation:"Semboyan tertulis pada pita yang dicengkeram kaki burung Garuda."},
  { id:"TWK-17", section:"TWK", question:"UUD 1945 disahkan oleh ...", options:[
    {key:"A",text:"BPUPKI"},{key:"B",text:"PPKI"},{key:"C",text:"KNIP"},{key:"D",text:"MPR"},{key:"E",text:"DPR"}],
    answer:"B", explanation:"UUD 1945 disahkan oleh PPKI pada 18 Agustus 1945."},
  { id:"TWK-18", section:"TWK", question:"Tugas utama Badan Pemeriksa Keuangan adalah ...", options:[
    {key:"A",text:"Memeriksa pengelolaan dan tanggung jawab keuangan negara"},{key:"B",text:"Menyusun anggaran negara"},{key:"C",text:"Menetapkan undang-undang"},{key:"D",text:"Menguji undang-undang"},{key:"E",text:"Mengangkat menteri"}],
    answer:"A", explanation:"BPK memeriksa pengelolaan dan tanggung jawab keuangan negara."},
  { id:"TWK-19", section:"TWK", question:"Presiden dapat diberhentikan MPR atas usul DPR setelah ada putusan dari ...", options:[
    {key:"A",text:"Mahkamah Agung"},{key:"B",text:"BPK"},{key:"C",text:"Mahkamah Konstitusi"},{key:"D",text:"Komisi Yudisial"},{key:"E",text:"DPD"}],
    answer:"C", explanation:"MK memutuskan bahwa Presiden terbukti melakukan pelanggaran hukum atau tidak lagi memenuhi syarat."},
  { id:"TWK-20", section:"TWK", question:"Contoh perilaku integritas ASN adalah ...", options:[
    {key:"A",text:"Konsisten antara ucapan dan perbuatan serta menolak gratifikasi"},{key:"B",text:"Menerima hadiah dari pihak yang diurus"},{key:"C",text:"Memilih teman dalam pelayanan"},{key:"D",text:"Menunda layanan tanpa alasan"},{key:"E",text:"Mengutamakan kepentingan pribadi"}],
    answer:"A", explanation:"Integritas tercermin dari konsistensi, kejujuran, dan penolakan terhadap gratifikasi."},
  { id:"TWK-21", section:"TWK", question:"Sikap nasionalisme yang tepat bagi ASN adalah ...", options:[
    {key:"A",text:"Mengutamakan kepentingan golongan"},{key:"B",text:"Menolak semua budaya asing"},{key:"C",text:"Membatasi kerja sama antardaerah"},{key:"D",text:"Mengutamakan kepentingan bangsa dan negara di atas kepentingan pribadi"},{key:"E",text:"Mementingkan keuntungan pribadi"}],
    answer:"D", explanation:"Nasionalisme menempatkan kepentingan bangsa dan negara di atas kepentingan pribadi/golongan."},
  { id:"TWK-22", section:"TWK", question:"Musyawarah untuk mencapai mufakat merupakan pengamalan sila ke-...", options:[
    {key:"A",text:"1"},{key:"B",text:"2"},{key:"C",text:"3"},{key:"D",text:"4"},{key:"E",text:"5"}],
    answer:"D", explanation:"Musyawarah mufakat adalah wujud sila ke-4."},
  { id:"TWK-23", section:"TWK", question:"Hak untuk hidup dan mempertahankan hidup dijamin dalam UUD 1945 Pasal ...", options:[
    {key:"A",text:"28A"},{key:"B",text:"28B"},{key:"C",text:"28C"},{key:"D",text:"28D"},{key:"E",text:"28E"}],
    answer:"A", explanation:"Pasal 28A menjamin hak untuk hidup dan mempertahankan kehidupan."},
  { id:"TWK-24", section:"TWK", question:"Bahasa negara diatur dalam UUD 1945 Pasal ...", options:[
    {key:"A",text:"34"},{key:"B",text:"35"},{key:"C",text:"36"},{key:"D",text:"37"},{key:"E",text:"38"}],
    answer:"C", explanation:"Pasal 36 menyatakan bahasa negara ialah Bahasa Indonesia."},
  { id:"TWK-25", section:"TWK", question:"Wawasan Nusantara adalah cara pandang bangsa Indonesia tentang diri dan lingkungannya berdasarkan ...", options:[
    {key:"A",text:"Pancasila dan UUD 1945"},{key:"B",text:"Sumpah Pemuda saja"},{key:"C",text:"Keputusan Presiden"},{key:"D",text:"Peraturan Menteri"},{key:"E",text:"Kebiasaan daerah"}],
    answer:"A", explanation:"Wawasan Nusantara berlandaskan Pancasila dan UUD 1945."},
  { id:"TWK-26", section:"TWK", question:"Ketahanan nasional adalah kondisi dinamis bangsa yang berisi ...", options:[
    {key:"A",text:"Kekayaan alam yang melimpah"},{key:"B",text:"Jumlah penduduk yang besar"},{key:"C",text:"Ketangguhan dan keuletan dalam menghadapi tantangan"},{key:"D",text:"Kekuatan militer semata"},{key:"E",text:"Hubungan luar negeri yang luas"}],
    answer:"C", explanation:"Ketahanan nasional mencakup ketangguhan dan keuletan bangsa menghadapi ancaman."},
  { id:"TWK-27", section:"TWK", question:"Bela negara secara nonfisik dapat diwujudkan melalui ...", options:[
    {key:"A",text:"Pendidikan kewarganegaraan, disiplin, dan pengabdian"},{key:"B",text:"Wajib militer"},{key:"C",text:"Penguasaan senjata"},{key:"D",text:"Latihan tempur"},{key:"E",text:"Operasi militer"}],
    answer:"A", explanation:"Bela negara nonfisik dapat dilakukan melalui pendidikan kewarganegaraan, disiplin, dan pengabdian."},
  { id:"TWK-28", section:"TWK", question:"Ancaman terhadap ideologi Pancasila yang perlu diwaspadai ASN adalah ...", options:[
    {key:"A",text:"Gotong royong"},{key:"B",text:"Radikalisme"},{key:"C",text:"Musyawarah"},{key:"D",text:"Toleransi"},{key:"E",text:"Bhinneka Tunggal Ika"}],
    answer:"B", explanation:"Radikalisme dapat mengancam ideologi Pancasila dan persatuan bangsa."},
  { id:"TWK-29", section:"TWK", question:"Nilai instrumental Pancasila diwujudkan dalam bentuk ...", options:[
    {key:"A",text:"Nilai yang bersifat universal"},{key:"B",text:"Kebiasaan masyarakat"},{key:"C",text:"Cita-cita bangsa"},{key:"D",text:"UUD 1945 dan peraturan perundang-undangan"},{key:"E",text:"Pidato pejabat"}],
    answer:"D", explanation:"Nilai instrumental adalah penjabaran nilai dasar dalam UUD 1945 dan peraturan perundang-undangan."},
  { id:"TWK-30", section:"TWK", question:"Sila ke-5 Pancasila dilambangkan dengan ...", options:[
    {key:"A",text:"Bintang"},{key:"B",text:"Rantai"},{key:"C",text:"Pohon beringin"},{key:"D",text:"Kepala banteng"},{key:"E",text:"Padi dan kapas"}],
    answer:"E", explanation:"Sila ke-5 (Keadilan sosial bagi seluruh rakyat Indonesia) dilambangkan padi dan kapas."},

  // ================= TIU (35 soal) =================
  // Komposisi berimbang: 10 verbal, 9 numerik (3 deret), 16 penalaran logis/analitis.
  { id:"TIU-1", section:"TIU", question:"Sinonim kata 'NARATIF' adalah ...", options:[
    {key:"A",text:"Prosa"},{key:"B",text:"Puisi"},{key:"C",text:"Deskriptif"},{key:"D",text:"Cerita"},{key:"E",text:"Ajakan"}],
    answer:"D", explanation:"Naratif berkaitan dengan penceritaan/cerita."},
  { id:"TIU-2", section:"TIU", question:"Antonim kata 'MAYORITAS' adalah ...", options:[
    {key:"A",text:"Minoritas"},{key:"B",text:"Pluralitas"},{key:"C",text:"Dominan"},{key:"D",text:"Banyak"},{key:"E",text:"Umum"}],
    answer:"A", explanation:"Lawan kata mayoritas adalah minoritas."},
  { id:"TIU-3", section:"TIU", question:"Analogi: DOKTER : RUMAH SAKIT = GURU : ...", options:[
    {key:"A",text:"Buku"},{key:"B",text:"Sekolah"},{key:"C",text:"Murid"},{key:"D",text:"Kelas"},{key:"E",text:"Pelajaran"}],
    answer:"B", explanation:"Dokter bekerja di rumah sakit, guru bekerja di sekolah."},
  { id:"TIU-4", section:"TIU", question:"Sinonim kata 'KONTRADIKSI' adalah ...", options:[
    {key:"A",text:"Kesepakatan"},{key:"B",text:"Keserasian"},{key:"C",text:"Pertentangan"},{key:"D",text:"Penguatan"},{key:"E",text:"Persamaan"}],
    answer:"C", explanation:"Kontradiksi berarti pertentangan atau ketidaksesuaian."},
  { id:"TIU-5", section:"TIU", question:"Antonim kata 'DEFISIT' adalah ...", options:[
    {key:"A",text:"Neraca"},{key:"B",text:"Surplus"},{key:"C",text:"Anggaran"},{key:"D",text:"Rugi"},{key:"E",text:"Utang"}],
    answer:"B", explanation:"Defisit (kurang) berlawanan dengan surplus (lebih)."},
  { id:"TIU-6", section:"TIU", question:"Analogi: PENA : TINTA = KUAS : ...", options:[
    {key:"A",text:"Cat"},{key:"B",text:"Kanvas"},{key:"C",text:"Pelukis"},{key:"D",text:"Gambar"},{key:"E",text:"Dinding"}],
    answer:"A", explanation:"Pena memakai tinta, kuas memakai cat."},
  { id:"TIU-7", section:"TIU", question:"Sinonim kata 'MITIGASI' adalah ...", options:[
    {key:"A",text:"Peningkatan risiko"},{key:"B",text:"Pengurangan risiko"},{key:"C",text:"Pemindahan lokasi"},{key:"D",text:"Penambahan biaya"},{key:"E",text:"Percepatan proses"}],
    answer:"B", explanation:"Mitigasi adalah tindakan untuk mengurangi risiko atau dampak."},
  { id:"TIU-8", section:"TIU", question:"Antonim kata 'SPORADIS' adalah ...", options:[
    {key:"A",text:"Jarang"},{key:"B",text:"Mendadak"},{key:"C",text:"Kerap"},{key:"D",text:"Acak"},{key:"E",text:"Terpisah"}],
    answer:"C", explanation:"Sporadis berarti jarang dan tidak teratur; lawannya kerap/teratur."},
  { id:"TIU-9", section:"TIU", question:"Analogi: RAMBUT : KEPALA = KUKU : ...", options:[
    {key:"A",text:"Tangan"},{key:"B",text:"Jari"},{key:"C",text:"Kulit"},{key:"D",text:"Kaki"},{key:"E",text:"Tubuh"}],
    answer:"B", explanation:"Rambut tumbuh di kepala, kuku tumbuh di jari."},
  { id:"TIU-10", section:"TIU", question:"Analogi: GURU : MENGAJAR = PETANI : ...", options:[
    {key:"A",text:"Sawah"},{key:"B",text:"Padi"},{key:"C",text:"Menanam"},{key:"D",text:"Panen"},{key:"E",text:"Membajak"}],
    answer:"C", explanation:"Guru bekerja dengan mengajar, petani bekerja dengan menanam."},
  { id:"TIU-11", section:"TIU", question:"Deret: 2, 6, 12, 20, 30, ... Angka berikutnya adalah ...", options:[
    {key:"A",text:"40"},{key:"B",text:"42"},{key:"C",text:"44"},{key:"D",text:"46"},{key:"E",text:"48"}],
    answer:"B", explanation:"Pola selisih +4, +6, +8, +10, +12 sehingga 30 + 12 = 42."},
  { id:"TIU-12", section:"TIU", question:"Deret: 2, 3, 5, 8, 13, 21, ... Angka berikutnya adalah ...", options:[
    {key:"A",text:"29"},{key:"B",text:"31"},{key:"C",text:"34"},{key:"D",text:"35"},{key:"E",text:"42"}],
    answer:"C", explanation:"Pola Fibonacci: 13 + 21 = 34."},
  { id:"TIU-13", section:"TIU", question:"Deret: 81, 27, 9, 3, ... Angka berikutnya adalah ...", options:[
    {key:"A",text:"1"},{key:"B",text:"0"},{key:"C",text:"2"},{key:"D",text:"1,5"},{key:"E",text:"3"}],
    answer:"A", explanation:"Setiap suku dibagi 3 sehingga 3 : 3 = 1."},
  { id:"TIU-14", section:"TIU", question:"Di sebuah kantor, 15% dari 240 pegawai mengikuti pelatihan daring. Jumlah pegawai yang mengikuti pelatihan adalah ... orang.", options:[
    {key:"A",text:"24"},{key:"B",text:"30"},{key:"C",text:"36"},{key:"D",text:"42"},{key:"E",text:"48"}],
    answer:"C", explanation:"15/100 x 240 = 36 pegawai."},
  { id:"TIU-15", section:"TIU", question:"Harga sebuah barang Rp80.000. Barang didiskon 25%, lalu dikenakan PPN 10% dari harga setelah diskon. Harga akhirnya adalah ...", options:[
    {key:"A",text:"Rp62.000"},{key:"B",text:"Rp66.000"},{key:"C",text:"Rp68.000"},{key:"D",text:"Rp70.000"},{key:"E",text:"Rp72.000"}],
    answer:"B", explanation:"Setelah diskon 80.000 x 75% = 60.000. Ditambah PPN 10% menjadi 66.000."},
  { id:"TIU-16", section:"TIU", question:"Manakah pernyataan yang benar tentang 25% dari 80 dan 20% dari 95?", options:[
    {key:"A",text:"25% dari 80 lebih besar"},{key:"B",text:"20% dari 95 lebih besar"},{key:"C",text:"Keduanya sama"},{key:"D",text:"Tidak dapat ditentukan"},{key:"E",text:"20% dari 95 dua kali lipat"}],
    answer:"A", explanation:"25% x 80 = 20 dan 20% x 95 = 19, jadi 25% dari 80 lebih besar."},
  { id:"TIU-17", section:"TIU", question:"Diketahui x = 2/3 dan y = 3/5. Hubungan yang tepat adalah ...", options:[
    {key:"A",text:"x > y"},{key:"B",text:"x < y"},{key:"C",text:"x = y"},{key:"D",text:"x = 2y"},{key:"E",text:"Tidak dapat ditentukan"}],
    answer:"A", explanation:"2/3 ≈ 0,67 dan 3/5 = 0,6 sehingga x > y."},
  { id:"TIU-18", section:"TIU", question:"Sebuah pekerjaan dapat diselesaikan 6 orang dalam 10 hari. Jika dikerjakan 4 orang, waktu yang dibutuhkan adalah ...", options:[
    {key:"A",text:"12 hari"},{key:"B",text:"13 hari"},{key:"C",text:"15 hari"},{key:"D",text:"16 hari"},{key:"E",text:"18 hari"}],
    answer:"C", explanation:"Perbandingan berbalik nilai: 6 x 10 = 4 x t sehingga t = 15 hari."},
  { id:"TIU-19", section:"TIU", question:"Sebuah mobil melaju dengan kecepatan 60 km/jam selama 2,5 jam. Jarak yang ditempuh adalah ...", options:[
    {key:"A",text:"120 km"},{key:"B",text:"130 km"},{key:"C",text:"140 km"},{key:"D",text:"150 km"},{key:"E",text:"160 km"}],
    answer:"D", explanation:"Jarak = kecepatan x waktu = 60 x 2,5 = 150 km."},
  { id:"TIU-20", section:"TIU", question:"Silogisme: Semua pegawai disiplin. Budi adalah pegawai. Kesimpulan yang tepat adalah ...", options:[
    {key:"A",text:"Budi mungkin disiplin"},{key:"B",text:"Budi tidak disiplin"},{key:"C",text:"Budi disiplin"},{key:"D",text:"Semua disiplin adalah Budi"},{key:"E",text:"Tidak dapat disimpulkan"}],
    answer:"C", explanation:"Modus ponens: karena Budi pegawai, maka Budi disiplin."},
  { id:"TIU-21", section:"TIU", question:"Jika semua A adalah B dan sebagian B adalah C, maka ...", options:[
    {key:"A",text:"Semua A adalah C"},{key:"B",text:"Semua C adalah A"},{key:"C",text:"Sebagian C mungkin A"},{key:"D",text:"Tidak ada A yang C"},{key:"E",text:"Semua B adalah A"}],
    answer:"C", explanation:"Tidak dapat dipastikan, tetapi ada kemungkinan sebagian C adalah A."},
  { id:"TIU-22", section:"TIU", question:"Jika hujan maka jalan basah. Ternyata jalan tidak basah. Kesimpulannya adalah ...", options:[
    {key:"A",text:"Tidak hujan"},{key:"B",text:"Hujan"},{key:"C",text:"Jalan kering"},{key:"D",text:"Tidak dapat disimpulkan"},{key:"E",text:"Hujan sebentar"}],
    answer:"A", explanation:"Modus tollens: karena akibat tidak terjadi, sebab juga tidak terjadi."},
  { id:"TIU-23", section:"TIU", question:"Ani lebih tua dari Budi. Budi lebih tua dari Cici. Dedi lebih muda dari Cici. Siapakah yang paling muda?", options:[
    {key:"A",text:"Dedi"},{key:"B",text:"Cici"},{key:"C",text:"Budi"},{key:"D",text:"Ani"},{key:"E",text:"Tidak dapat ditentukan"}],
    answer:"A", explanation:"Urutan dari tertua: Ani, Budi, Cici, Dedi sehingga Dedi paling muda."},
  { id:"TIU-24", section:"TIU", question:"Lima siswa A, B, C, D, dan E duduk berurutan dari kiri ke kanan. C duduk di tengah, A di ujung kiri, B tepat di kiri C, dan D tepat di kanan C. Siapa yang duduk di ujung kanan?", options:[
    {key:"A",text:"A"},{key:"B",text:"B"},{key:"C",text:"C"},{key:"D",text:"D"},{key:"E",text:"E"}],
    answer:"E", explanation:"Urutannya A, B, C, D, E sehingga ujung kanan diduduki E."},
  { id:"TIU-25", section:"TIU", question:"Buku A lebih tebal dari buku B. Buku B lebih tebal dari buku C. Buku D lebih tipis dari buku C. Buku manakah yang paling tipis?", options:[
    {key:"A",text:"Buku D"},{key:"B",text:"Buku C"},{key:"C",text:"Buku B"},{key:"D",text:"Buku A"},{key:"E",text:"Tidak dapat ditentukan"}],
    answer:"A", explanation:"Urutan ketebalan A > B > C > D sehingga D paling tipis."},
  { id:"TIU-26", section:"TIU", question:"Nilai Rina lebih tinggi dari Sari. Nilai Tono lebih rendah dari Sari. Nilai Umar lebih tinggi dari Rina. Urutan nilai dari tertinggi ke terendah adalah ...", options:[
    {key:"A",text:"Umar, Rina, Sari, Tono"},{key:"B",text:"Rina, Umar, Sari, Tono"},{key:"C",text:"Umar, Sari, Rina, Tono"},{key:"D",text:"Tono, Sari, Rina, Umar"},{key:"E",text:"Umar, Rina, Tono, Sari"}],
    answer:"A", explanation:"Umar > Rina > Sari > Tono."},
  { id:"TIU-27", section:"TIU", question:"Jika belajar maka lulus. Jika lulus maka mendapat beasiswa. Kesimpulan yang tepat adalah ...", options:[
    {key:"A",text:"Jika belajar maka mendapat beasiswa"},{key:"B",text:"Jika mendapat beasiswa maka belajar"},{key:"C",text:"Jika tidak belajar maka tidak mendapat beasiswa"},{key:"D",text:"Belajar dan tidak mendapat beasiswa"},{key:"E",text:"Tidak dapat disimpulkan"}],
    answer:"A", explanation:"Silogisme hipotetis: belajar → lulus → mendapat beasiswa."},
  { id:"TIU-28", section:"TIU", question:"Kontraposisi dari pernyataan 'Jika suatu bilangan habis dibagi 6 maka habis dibagi 3' adalah ...", options:[
    {key:"A",text:"Jika habis dibagi 3 maka habis dibagi 6"},{key:"B",text:"Jika tidak habis dibagi 3 maka tidak habis dibagi 6"},{key:"C",text:"Jika tidak habis dibagi 6 maka tidak habis dibagi 3"},{key:"D",text:"Jika habis dibagi 6 maka tidak habis dibagi 3"},{key:"E",text:"Tidak ada kesimpulan"}],
    answer:"B", explanation:"Kontraposisi p → q adalah ~q → ~p."},
  { id:"TIU-29", section:"TIU", question:"Semua dokter memakai jas putih. Sebagian dokter adalah wanita. Kesimpulan yang tepat adalah ...", options:[
    {key:"A",text:"Semua wanita memakai jas putih"},{key:"B",text:"Sebagian wanita memakai jas putih"},{key:"C",text:"Semua pemakai jas putih adalah dokter wanita"},{key:"D",text:"Tidak ada wanita yang memakai jas putih"},{key:"E",text:"Semua dokter adalah wanita"}],
    answer:"B", explanation:"Wanita yang berprofesi dokter pasti memakai jas putih, sehingga sebagian wanita memakai jas putih."},
  { id:"TIU-30", section:"TIU", question:"Sebuah tim berisi 3 orang dipilih dari A, B, C, D, dan E. A harus terpilih, sedangkan B tidak boleh terpilih bersama C. Jika B terpilih, komposisi tim yang mungkin adalah ...", options:[
    {key:"A",text:"A, B, dan D"},{key:"B",text:"A, B, dan C"},{key:"C",text:"B, C, dan D"},{key:"D",text:"A, C, dan E"},{key:"E",text:"B, D, dan E"}],
    answer:"A", explanation:"A wajib ikut, B terpilih maka C tidak boleh ikut; pilihan yang memenuhi hanya A, B, dan D."},
  { id:"TIU-31", section:"TIU", question:"Lima rumah berjajar dari kiri ke kanan. Rumah F berada di ujung kanan. Rumah A tepat di kiri F. Rumah B berada di ujung kiri. Rumah C tepat di kanan B. Rumah manakah yang berada di tengah?", options:[
    {key:"A",text:"Rumah A"},{key:"B",text:"Rumah B"},{key:"C",text:"Rumah C"},{key:"D",text:"Rumah D"},{key:"E",text:"Rumah E"}],
    answer:"D", explanation:"Urutannya B, C, D, A, F sehingga rumah di tengah adalah D."},
  { id:"TIU-32", section:"TIU", question:"Tidak ada pegawai yang datang terlambat. Sebagian pegawai memakai kacamata. Kesimpulan yang tepat adalah ...", options:[
    {key:"A",text:"Semua pemakai kacamata datang terlambat"},{key:"B",text:"Tidak ada pemakai kacamata yang pegawai"},{key:"C",text:"Sebagian pemakai kacamata tidak datang terlambat"},{key:"D",text:"Semua pegawai memakai kacamata"},{key:"E",text:"Tidak dapat disimpulkan"}],
    answer:"C", explanation:"Pegawai yang memakai kacamata tidak terlambat, sehingga sebagian pemakai kacamata tidak datang terlambat."},
  { id:"TIU-33", section:"TIU", question:"Dalam sebuah antrean, Dina berada sebelum Eka. Eka berada setelah Fajar. Fajar berada sebelum Dina. Siapakah yang paling depan?", options:[
    {key:"A",text:"Fajar"},{key:"B",text:"Dina"},{key:"C",text:"Eka"},{key:"D",text:"Tidak dapat ditentukan"},{key:"E",text:"Semua sama"}],
    answer:"A", explanation:"Urutannya Fajar, Dina, Eka sehingga Fajar paling depan."},
  { id:"TIU-34", section:"TIU", question:"Jika A lebih tinggi dari B dan B lebih tinggi dari C, maka pernyataan yang pasti benar adalah ...", options:[
    {key:"A",text:"A lebih tinggi dari C"},{key:"B",text:"C lebih tinggi dari A"},{key:"C",text:"A sama tinggi dengan C"},{key:"D",text:"B paling tinggi"},{key:"E",text:"Tidak dapat disimpulkan"}],
    answer:"A", explanation:"Sifat transitif: A > B dan B > C maka A > C."},
  { id:"TIU-35", section:"TIU", question:"Lima orang P, Q, R, S, dan T berbaris dari depan ke belakang. R berada di depan S. T berada di belakang Q. P berada di depan R. Q berada di depan P. Urutan yang mungkin adalah ...", options:[
    {key:"A",text:"Q, P, R, S, T"},{key:"B",text:"P, Q, R, S, T"},{key:"C",text:"Q, P, S, R, T"},{key:"D",text:"T, Q, P, R, S"},{key:"E",text:"R, P, Q, T, S"}],
    answer:"A", explanation:"Q di depan P di depan R di depan S, dan T di belakang Q; urutan Q, P, R, S, T memenuhi semua syarat."},

  // ================= TKP (45 soal) =================
  { id:"TKP-1", section:"TKP", question:"Anda mendapat keluhan warga tentang layanan yang lambat. Sikap Anda ...", options:[
    {key:"A",text:"Menjelaskan bahwa antrean memang panjang",score:2},
    {key:"B",text:"Meminta warga bersabar tanpa tindakan",score:1},
    {key:"C",text:"Mendengarkan keluhan, meminta maaf, dan mencari solusi percepatan layanan",score:5},
    {key:"D",text:"Mencatat keluhan dan menyampaikannya ke atasan untuk ditindaklanjuti",score:4},
    {key:"E",text:"Meneruskan keluhan ke petugas lain tanpa memastikan tindak lanjut",score:3}],
    explanation:"Orientasi pelayanan menuntut respons cepat, empatik, dan solutif."},
  { id:"TKP-2", section:"TKP", question:"Tim Anda mendapat tugas mendadak dengan tenggat singkat. Anda akan ...", options:[
    {key:"A",text:"Menolak karena di luar rencana",score:1},
    {key:"B",text:"Menunggu arahan detail tanpa inisiatif",score:2},
    {key:"C",text:"Mengerjakan sendiri agar cepat tanpa koordinasi",score:3},
    {key:"D",text:"Menyusun prioritas, membagi tugas, dan berkoordinasi aktif",score:5},
    {key:"E",text:"Bekerja bersama tim sesuai kemampuan tanpa target yang jelas",score:4}],
    explanation:"Kolaborasi dan manajemen prioritas dinilai tinggi."},
  { id:"TKP-3", section:"TKP", question:"Anda menemukan kesalahan data pada laporan yang hampir dikirim. Anda ...", options:[
    {key:"A",text:"Mengabaikan karena dianggap kecil",score:1},
    {key:"B",text:"Segera memperbaiki, memverifikasi, lalu melaporkan ke atasan",score:5},
    {key:"C",text:"Menyuruh orang lain memperbaiki",score:2},
    {key:"D",text:"Memperbaiki tanpa verifikasi",score:3},
    {key:"E",text:"Melaporkan ke atasan dan memperbaiki sesuai arahan",score:4}],
    explanation:"Akuntabel dan teliti dalam menjaga kualitas data."},
  { id:"TKP-4", section:"TKP", question:"Rekan kerja memiliki cara berbeda yang lebih efisien. Anda ...", options:[
    {key:"A",text:"Mempertahankan cara lama",score:1},
    {key:"B",text:"Mempelajari dan mencoba menerapkan jika sesuai",score:5},
    {key:"C",text:"Merasa tersaingi dan menjaga jarak",score:2},
    {key:"D",text:"Menunggu diwajibkan atasan",score:3},
    {key:"E",text:"Mencoba menerapkannya bila ada waktu",score:4}],
    explanation:"Adaptif dan terbuka terhadap perbaikan."},
  { id:"TKP-5", section:"TKP", question:"Saat melayani masyarakat, ada orang yang tidak paham prosedur online. Anda ...", options:[
    {key:"A",text:"Menyuruh membaca pengumuman",score:1},
    {key:"B",text:"Memandu langkah demi langkah dengan sabar",score:5},
    {key:"C",text:"Meminta datang lain hari",score:2},
    {key:"D",text:"Memberi tautan saja",score:3},
    {key:"E",text:"Mengarahkan ke petugas lain tanpa penjelasan",score:4}],
    explanation:"Pelayanan prima berarti sabar memandu hingga masyarakat paham."},
  { id:"TKP-6", section:"TKP", question:"Anda diminta mempelajari aplikasi baru untuk pekerjaan. Respons Anda ...", options:[
    {key:"A",text:"Menolak karena sudah nyaman dengan cara lama",score:1},
    {key:"B",text:"Mempelajari fitur penting yang dibutuhkan untuk tugas",score:4},
    {key:"C",text:"Mempelajari secara proaktif dan berbagi tips ke tim",score:5},
    {key:"D",text:"Menunggu pelatihan resmi saja",score:3},
    {key:"E",text:"Meminta rekan mengerjakan bagian Anda",score:2}],
    explanation:"Adaptif, kompeten, dan kolaboratif."},
  { id:"TKP-7", section:"TKP", question:"Atasan memberi kritik atas pekerjaan Anda. Anda ...", options:[
    {key:"A",text:"Membela diri tanpa mendengar",score:1},
    {key:"B",text:"Menerima, meminta masukan perbaikan, dan memperbaiki",score:5},
    {key:"C",text:"Menerima tetapi tidak mengubah apa pun",score:3},
    {key:"D",text:"Merasa kecewa dan mengurangi kinerja",score:2},
    {key:"E",text:"Meminta penjelasan lalu memperbaiki sebagian",score:4}],
    explanation:"Terbuka terhadap masukan dan bertanggung jawab."},
  { id:"TKP-8", section:"TKP", question:"Ada konflik kecil antarrekan tim. Anda ...", options:[
    {key:"A",text:"Membiarkan agar selesai sendiri",score:2},
    {key:"B",text:"Memihak teman dekat",score:1},
    {key:"C",text:"Mengajak bicara baik-baik dan fokus pada tujuan kerja",score:5},
    {key:"D",text:"Melaporkan ke atasan tanpa mencoba mediasi",score:3},
    {key:"E",text:"Mempertemukan kedua pihak saat situasi sudah tenang",score:4}],
    explanation:"Harmonis dan kolaboratif dalam menyelesaikan konflik."},
  { id:"TKP-9", section:"TKP", question:"Anda memiliki ide perbaikan layanan. Anda ...", options:[
    {key:"A",text:"Menyimpannya karena takut ditolak",score:1},
    {key:"B",text:"Menyampaikan dengan data atau contoh singkat kepada atasan/tim",score:5},
    {key:"C",text:"Mengeluh ke rekan tanpa usulan",score:2},
    {key:"D",text:"Menunggu forum formal saja",score:3},
    {key:"E",text:"Mencoba sendiri tanpa koordinasi",score:4}],
    explanation:"Inisiatif yang disertai data dan koordinasi dinilai tinggi."},
  { id:"TKP-10", section:"TKP", question:"Saat jam pulang masih ada warga yang butuh bantuan mendesak. Anda ...", options:[
    {key:"A",text:"Langsung pulang karena jam kerja selesai",score:1},
    {key:"B",text:"Membantu menyelesaikan yang mendesak lalu mencatatnya",score:5},
    {key:"C",text:"Meminta datang besok",score:2},
    {key:"D",text:"Melempar ke satpam",score:3},
    {key:"E",text:"Membantu sambil mengeluh",score:4}],
    explanation:"Orientasi pelayanan dengan tetap bertanggung jawab."},
  { id:"TKP-11", section:"TKP", question:"Anda membutuhkan data dari unit lain untuk laporan yang mendesak. Anda ...", options:[
    {key:"A",text:"Menunggu tanpa menghubungi unit tersebut",score:1},
    {key:"B",text:"Menghubungi dengan sopan, menjelaskan kebutuhan dan tenggat",score:5},
    {key:"C",text:"Meminta atasan memerintahkan unit tersebut",score:2},
    {key:"D",text:"Menggunakan data lama seadanya",score:3},
    {key:"E",text:"Menghubungi sekaligus menawarkan bantuan balik",score:4}],
    explanation:"Jejaring kerja dibangun dengan komunikasi sopan dan timbal balik."},
  { id:"TKP-12", section:"TKP", question:"Rekan baru kesulitan beradaptasi dengan pekerjaan. Anda ...", options:[
    {key:"A",text:"Membiarkan karena bukan tugas Anda",score:1},
    {key:"B",text:"Menawarkan bantuan dan berbagi pengalaman",score:5},
    {key:"C",text:"Menunggu ia bertanya",score:2},
    {key:"D",text:"Melaporkan ke atasan",score:3},
    {key:"E",text:"Memberi tahu lokasi informasi penting yang dibutuhkan",score:4}],
    explanation:"Kolaboratif dan peduli terhadap rekan kerja."},
  { id:"TKP-13", section:"TKP", question:"Dalam rapat lintas instansi, Anda memiliki usulan perbaikan. Anda ...", options:[
    {key:"A",text:"Diam karena merasa bukan peserta utama",score:1},
    {key:"B",text:"Menyampaikan usulan dengan data dan mendengar pendapat pihak lain",score:5},
    {key:"C",text:"Menyampaikan setelah rapat selesai",score:2},
    {key:"D",text:"Menyampaikan secara singkat tanpa data",score:3},
    {key:"E",text:"Berdiskusi dengan peserta lain lalu menyampaikan usulan bersama",score:4}],
    explanation:"Kolaborasi lintas instansi dinilai tinggi."},
  { id:"TKP-14", section:"TKP", question:"Anda bekerja sama dengan mitra yang memiliki kebiasaan kerja berbeda. Anda ...", options:[
    {key:"A",text:"Memaksa mitra mengikuti cara Anda",score:1},
    {key:"B",text:"Menyepakati cara kerja bersama yang saling menguntungkan",score:5},
    {key:"C",text:"Mengalah total agar cepat selesai",score:2},
    {key:"D",text:"Mengikuti mitra tanpa klarifikasi",score:3},
    {key:"E",text:"Berkomunikasi formal seperlunya",score:4}],
    explanation:"Kemitraan yang baik dibangun dengan kesepakatan bersama."},
  { id:"TKP-15", section:"TKP", question:"Anda ditunjuk menjadi koordinator kegiatan. Anda ...", options:[
    {key:"A",text:"Mengerjakan semua sendiri agar cepat",score:2},
    {key:"B",text:"Membagi peran sesuai kemampuan, memantau, dan berkomunikasi rutin",score:5},
    {key:"C",text:"Membiarkan anggota bekerja sendiri",score:1},
    {key:"D",text:"Menunjuk teman dekat",score:3},
    {key:"E",text:"Meminta masukan anggota lalu menyusun rencana",score:4}],
    explanation:"Kepemimpinan yang baik mendelegasikan dan memantau."},
  { id:"TKP-16", section:"TKP", question:"Ada informasi penting yang harus diketahui tim. Anda ...", options:[
    {key:"A",text:"Menyimpan sendiri",score:1},
    {key:"B",text:"Menyampaikan lewat saluran resmi dan memastikan dipahami",score:5},
    {key:"C",text:"Menyampaikan kepada satu orang saja",score:2},
    {key:"D",text:"Menunggu ditanya",score:3},
    {key:"E",text:"Menyampaikan di grup lalu menanyakan tanggapan",score:4}],
    explanation:"Komunikasi efektif memastikan informasi sampai dan dipahami."},
  { id:"TKP-17", section:"TKP", question:"Rekan kerja Anda sedang beribadah sesuai agamanya. Anda ...", options:[
    {key:"A",text:"Mengganggu karena pekerjaan mendesak",score:1},
    {key:"B",text:"Menghormati dan memberi kesempatan hingga selesai",score:5},
    {key:"C",text:"Diam tetapi mengeluh",score:2},
    {key:"D",text:"Meminta ia menunda ibadah",score:3},
    {key:"E",text:"Menjaga ketenangan saat rekan beribadah",score:4}],
    explanation:"Toleransi beragama adalah bagian dari sosial budaya."},
  { id:"TKP-18", section:"TKP", question:"Warga ingin menggelar prosesi adat di sekitar kantor layanan. Anda ...", options:[
    {key:"A",text:"Menolak karena mengganggu",score:1},
    {key:"B",text:"Berkoordinasi agar prosesi tertib tanpa mengganggu layanan",score:5},
    {key:"C",text:"Membiarkannya tanpa pengaturan",score:2},
    {key:"D",text:"Meminta mereka pergi",score:3},
    {key:"E",text:"Menjelaskan aturan dan mencari waktu yang sesuai",score:4}],
    explanation:"Menghargai budaya sambil menjaga ketertiban layanan."},
  { id:"TKP-19", section:"TKP", question:"Rekan berbicara dengan logat yang berbeda dari Anda. Anda ...", options:[
    {key:"A",text:"Menertawakan logatnya",score:1},
    {key:"B",text:"Menghargai dan berusaha memahami maksudnya",score:5},
    {key:"C",text:"Meminta ia berbicara seperti Anda",score:2},
    {key:"D",text:"Menghindari berkomunikasi",score:3},
    {key:"E",text:"Mengulang dengan sabar untuk memastikan paham",score:4}],
    explanation:"Menghargai keberagaman bahasa dan budaya."},
  { id:"TKP-20", section:"TKP", question:"Anda ditugaskan di daerah yang mayoritas penduduknya berbeda budaya dengan Anda. Anda ...", options:[
    {key:"A",text:"Menyesuaikan diri dan menghormati kebiasaan setempat",score:5},
    {key:"B",text:"Menuntut agar dilayani sesuai daerah asal",score:1},
    {key:"C",text:"Bergaul hanya dengan orang seasal",score:2},
    {key:"D",text:"Acuh terhadap kebiasaan setempat",score:3},
    {key:"E",text:"Mempelajari sebagian kebiasaan setempat",score:4}],
    explanation:"Adaptif dan menghargai budaya lokal."},
  { id:"TKP-21", section:"TKP", question:"Tetangga beda suku mengadakan acara besar. Anda ...", options:[
    {key:"A",text:"Menutup pintu dan menghindar",score:1},
    {key:"B",text:"Membantu sebisanya dan menjaga kerukunan",score:5},
    {key:"C",text:"Hanya menonton dari jauh",score:2},
    {key:"D",text:"Mengeluh soal kebisingan",score:3},
    {key:"E",text:"Menyapa dan memberi ucapan selamat",score:4}],
    explanation:"Kerukunan antarwarga memperkuat persatuan."},
  { id:"TKP-22", section:"TKP", question:"Anda bekerja dengan rekan yang memiliki kebutuhan khusus. Anda ...", options:[
    {key:"A",text:"Mengabaikannya",score:1},
    {key:"B",text:"Menyesuaikan komunikasi dan memberi dukungan yang diperlukan",score:5},
    {key:"C",text:"Menganggapnya tidak mampu bekerja",score:2},
    {key:"D",text:"Menghindari kerja sama",score:3},
    {key:"E",text:"Membantu tanpa bertanya kebutuhannya",score:4}],
    explanation:"Inklusif dan menghargai keberagaman kemampuan."},
  { id:"TKP-23", section:"TKP", question:"Anda ditugaskan menjadi pembawa acara yang dihadiri beragam suku. Anda ...", options:[
    {key:"A",text:"Menolak karena tidak menguasai budaya setempat",score:1},
    {key:"B",text:"Mempelajari adat setempat dan memakai bahasa yang inklusif",score:5},
    {key:"C",text:"Memakai gaya sendiri tanpa menyesuaikan",score:2},
    {key:"D",text:"Meniru tanpa memahami maknanya",score:3},
    {key:"E",text:"Berkonsultasi dengan tokoh setempat lalu menyusun acara",score:4}],
    explanation:"Menghargai budaya lokal dalam tugas profesional."},
  { id:"TKP-24", section:"TKP", question:"Terjadi konflik antarwarga beda suku di lingkungan Anda. Anda ...", options:[
    {key:"A",text:"Memihak salah satu kelompok",score:1},
    {key:"B",text:"Memediasi dengan adil dan mengedepankan musyawarah",score:5},
    {key:"C",text:"Membiarkan sampai reda sendiri",score:2},
    {key:"D",text:"Melaporkan tanpa upaya mediasi",score:3},
    {key:"E",text:"Mengajak tokoh masyarakat menenangkan kedua pihak",score:4}],
    explanation:"Mediasi yang adil menjaga kerukunan."},
  { id:"TKP-25", section:"TKP", question:"Data pribadi warga terkirim ke grup WhatsApp kantor. Anda ...", options:[
    {key:"A",text:"Membagikannya ke pihak lain",score:1},
    {key:"B",text:"Menghapus dan mengingatkan pentingnya menjaga data pribadi",score:5},
    {key:"C",text:"Diam saja",score:2},
    {key:"D",text:"Meneruskan ke rekan lain",score:3},
    {key:"E",text:"Melaporkan ke atasan agar ditindaklanjuti",score:4}],
    explanation:"Perlindungan data pribadi adalah bagian dari etika digital."},
  { id:"TKP-26", section:"TKP", question:"Anda memiliki akun untuk aplikasi kerja. Anda ...", options:[
    {key:"A",text:"Membagikan kata sandi ke rekan",score:1},
    {key:"B",text:"Menjaga kerahasiaan dan mengganti kata sandi berkala",score:5},
    {key:"C",text:"Memakai kata sandi yang sederhana",score:2},
    {key:"D",text:"Menulis kata sandi di meja kerja",score:3},
    {key:"E",text:"Mengaktifkan verifikasi dua langkah",score:4}],
    explanation:"Keamanan akun adalah tanggung jawab pengguna."},
  { id:"TKP-27", section:"TKP", question:"Ada informasi yang belum jelas kebenarannya di grup kantor. Anda ...", options:[
    {key:"A",text:"Ikut menyebarkannya",score:1},
    {key:"B",text:"Memverifikasi ke sumber resmi lalu mengklarifikasi dengan sopan",score:5},
    {key:"C",text:"Diam saja",score:2},
    {key:"D",text:"Menegur dengan emosi",score:3},
    {key:"E",text:"Menghapus dan menjelaskan singkat alasannya",score:4}],
    explanation:"Literasi digital menuntut verifikasi sebelum menyebar informasi."},
  { id:"TKP-28", section:"TKP", question:"Kantor Anda menerapkan aplikasi pelayanan baru. Anda ...", options:[
    {key:"A",text:"Menolak memakainya",score:1},
    {key:"B",text:"Mempelajari, berlatih, dan membantu rekan",score:5},
    {key:"C",text:"Menunggu pelatihan resmi",score:2},
    {key:"D",text:"Memakainya seperlunya",score:3},
    {key:"E",text:"Mencari panduan dan mencoba fitur utama",score:4}],
    explanation:"Adaptif terhadap teknologi baru."},
  { id:"TKP-29", section:"TKP", question:"Anda menerima email yang meminta data akun dengan tautan mencurigakan. Anda ...", options:[
    {key:"A",text:"Membuka lampirannya",score:1},
    {key:"B",text:"Tidak membuka, lalu melaporkan ke tim TI",score:5},
    {key:"C",text:"Membalas email tersebut",score:2},
    {key:"D",text:"Meneruskannya ke teman",score:3},
    {key:"E",text:"Memeriksa alamat pengirim lalu menghapusnya",score:4}],
    explanation:"Waspada phishing dan laporkan ke pihak berwenang internal."},
  { id:"TKP-30", section:"TKP", question:"Saat rapat daring, koneksi internet Anda buruk. Anda ...", options:[
    {key:"A",text:"Keluar tanpa kabar",score:1},
    {key:"B",text:"Memberi tahu panitia dan mengikuti lewat telepon atau chat",score:5},
    {key:"C",text:"Diam saja",score:2},
    {key:"D",text:"Meminta rapat diulang",score:3},
    {key:"E",text:"Mematikan kamera dan pura-pura hadir",score:4}],
    explanation:"Komunikasi dan tanggung jawab dalam kerja daring."},
  { id:"TKP-31", section:"TKP", question:"Sebagai ASN, Anda menggunakan media sosial. Anda ...", options:[
    {key:"A",text:"Menyebar ujaran kebencian",score:1},
    {key:"B",text:"Menjaga etika serta menyebarkan informasi positif dan terverifikasi",score:5},
    {key:"C",text:"Berdebat emosional dengan warganet",score:2},
    {key:"D",text:"Tidak pernah memakai media sosial",score:3},
    {key:"E",text:"Mengomentari kebijakan dengan data",score:4}],
    explanation:"Etika digital mencerminkan profesionalisme ASN."},
  { id:"TKP-32", section:"TKP", question:"Data laporan Anda hilang karena belum dicadangkan. Anda ...", options:[
    {key:"A",text:"Menyalahkan sistem",score:1},
    {key:"B",text:"Mengakui, segera memulihkan, dan mulai mencadangkan data rutin",score:5},
    {key:"C",text:"Diam saja",score:2},
    {key:"D",text:"Membuat data baru seadanya",score:3},
    {key:"E",text:"Meminta perpanjangan waktu dan menyusun ulang data",score:4}],
    explanation:"Tanggung jawab dan perbaikan berkelanjutan."},
  { id:"TKP-33", section:"TKP", question:"Anda mendapat tugas yang tidak sesuai minat. Anda ...", options:[
    {key:"A",text:"Menolak tugas tersebut",score:1},
    {key:"B",text:"Mengerjakan dengan tanggung jawab sambil belajar",score:5},
    {key:"C",text:"Mengerjakan asal-asalan",score:2},
    {key:"D",text:"Mengerjakan sambil mengeluh",score:3},
    {key:"E",text:"Meminta pindah tugas",score:4}],
    explanation:"Profesionalisme berarti tetap bertanggung jawab atas tugas."},
  { id:"TKP-34", section:"TKP", question:"Anda diminta lembur karena pekerjaan mendesak. Anda ...", options:[
    {key:"A",text:"Menolak",score:1},
    {key:"B",text:"Bersedia dengan mengatur prioritas dan tetap menjaga kualitas",score:5},
    {key:"C",text:"Lembur sambil mengeluh",score:3},
    {key:"D",text:"Pulang diam-diam",score:2},
    {key:"E",text:"Berkoordinasi dengan tim untuk pembagian waktu lembur",score:4}],
    explanation:"Komitmen pada hasil dan kolaborasi."},
  { id:"TKP-35", section:"TKP", question:"Kesalahan Anda merugikan tim. Anda ...", options:[
    {key:"A",text:"Menyembunyikannya",score:1},
    {key:"B",text:"Mengakui, meminta maaf, dan memperbaiki",score:5},
    {key:"C",text:"Menyalahkan orang lain",score:2},
    {key:"D",text:"Diam berharap tidak diketahui",score:3},
    {key:"E",text:"Memperbaiki tanpa mengaku",score:4}],
    explanation:"Integritas dan akuntabilitas."},
  { id:"TKP-36", section:"TKP", question:"Atasan memberi tugas yang tampaknya di luar kewenangan Anda. Anda ...", options:[
    {key:"A",text:"Langsung menolak",score:1},
    {key:"B",text:"Mempelajari dasar kewenangan dan berdiskusi dengan atasan",score:5},
    {key:"C",text:"Mengerjakan tanpa memikirkan risiko",score:2},
    {key:"D",text:"Menyuruh orang lain mengerjakan",score:3},
    {key:"E",text:"Mencatat tugas dan meminta arahan tertulis",score:4}],
    explanation:"Profesional dengan memastikan dasar dan batas kewenangan."},
  { id:"TKP-37", section:"TKP", question:"Rekan meminta Anda memalsukan data laporan. Anda ...", options:[
    {key:"A",text:"Menuruti permintaannya",score:1},
    {key:"B",text:"Menolak dengan tegas dan menjelaskan risikonya",score:5},
    {key:"C",text:"Menolak tanpa penjelasan",score:2},
    {key:"D",text:"Diam saja",score:3},
    {key:"E",text:"Melaporkan ke atasan",score:4}],
    explanation:"Integritas dan kepatuhan pada aturan."},
  { id:"TKP-38", section:"TKP", question:"Anda menerima hadiah dari pihak yang sedang mengurus layanan. Anda ...", options:[
    {key:"A",text:"Menerima hadiah tersebut",score:1},
    {key:"B",text:"Menolak dengan sopan dan melaporkan sesuai ketentuan",score:5},
    {key:"C",text:"Menerima lalu membagikannya",score:2},
    {key:"D",text:"Menerima karena sudah biasa",score:3},
    {key:"E",text:"Menolak dan mencatat kejadiannya",score:4}],
    explanation:"Menolak gratifikasi adalah wujud integritas."},
  { id:"TKP-39", section:"TKP", question:"Tenggat sangat mepet, tetapi kualitas harus dijaga. Anda ...", options:[
    {key:"A",text:"Menyerahkan hasil seadanya",score:1},
    {key:"B",text:"Menyusun prioritas, berkomunikasi dengan atasan, dan menjaga kualitas inti",score:5},
    {key:"C",text:"Menunda pekerjaan",score:2},
    {key:"D",text:"Menyerahkan tanpa pemeriksaan",score:3},
    {key:"E",text:"Meminta bantuan rekan sambil tetap memeriksa hasil",score:4}],
    explanation:"Manajemen prioritas dan komunikasi yang baik."},
  { id:"TKP-40", section:"TKP", question:"Anda dipromosikan memimpin tim yang anggotanya lebih senior. Anda ...", options:[
    {key:"A",text:"Menolak karena merasa tidak layak",score:1},
    {key:"B",text:"Menghormati pengalaman mereka dan membangun komunikasi terbuka",score:5},
    {key:"C",text:"Memaksakan aturan baru",score:2},
    {key:"D",text:"Membiarkan tim berjalan sendiri",score:3},
    {key:"E",text:"Hanya dekat dengan anggota yang junior",score:4}],
    explanation:"Kepemimpinan yang menghargai pengalaman dan komunikatif."},
  { id:"TKP-41", section:"TKP", question:"Rekan Anda menyebarkan ajakan yang tidak menghargai perbedaan agama. Anda ...", options:[
    {key:"A",text:"Ikut menyebarkannya",score:1},
    {key:"B",text:"Menolak dan mengingatkan pentingnya toleransi",score:5},
    {key:"C",text:"Diam saja",score:2},
    {key:"D",text:"Menjauhinya tanpa penjelasan",score:3},
    {key:"E",text:"Melaporkan ke atasan agar ditindaklanjuti",score:4}],
    explanation:"Menjaga toleransi dan mencegah intoleransi."},
  { id:"TKP-42", section:"TKP", question:"Ada konten provokatif di grup kantor yang berpotensi memecah belah. Anda ...", options:[
    {key:"A",text:"Menyebarkannya",score:1},
    {key:"B",text:"Tidak menyebarkan, mengklarifikasi, dan melaporkan",score:5},
    {key:"C",text:"Diam saja",score:2},
    {key:"D",text:"Menegur dengan emosi",score:3},
    {key:"E",text:"Keluar dari grup",score:4}],
    explanation:"Menjaga persatuan dan melawan provokasi."},
  { id:"TKP-43", section:"TKP", question:"Anda diajak mengikuti kegiatan organisasi tertutup yang mencurigakan. Anda ...", options:[
    {key:"A",text:"Langsung ikut",score:1},
    {key:"B",text:"Berhati-hati, mencari informasi, dan menolak jika menyimpang",score:5},
    {key:"C",text:"Mengabaikan tanpa peduli",score:2},
    {key:"D",text:"Ikut tanpa bertanya",score:3},
    {key:"E",text:"Mengajak teman berdiskusi untuk memastikan",score:4}],
    explanation:"Waspada terhadap ajakan yang berpotensi radikal."},
  { id:"TKP-44", section:"TKP", question:"Anda menemukan konten yang menyerang Pancasila di media sosial. Anda ...", options:[
    {key:"A",text:"Menyebarkannya",score:1},
    {key:"B",text:"Tidak menyebarkan dan melaporkan ke pihak berwenang",score:5},
    {key:"C",text:"Mengabaikannya",score:2},
    {key:"D",text:"Berdebat di kolom komentar",score:3},
    {key:"E",text:"Menyimpannya sebagai bukti lalu melaporkan",score:4}],
    explanation:"Menjaga ideologi dan melapor melalui jalur yang benar."},
  { id:"TKP-45", section:"TKP", question:"Teman Anda mulai tertarik pada paham yang mengajarkan kekerasan. Anda ...", options:[
    {key:"A",text:"Membiarkannya",score:1},
    {key:"B",text:"Mengajak dialog, memberi pemahaman moderasi, dan melibatkan pembina",score:5},
    {key:"C",text:"Menjauhinya",score:2},
    {key:"D",text:"Memarahinya",score:3},
    {key:"E",text:"Melaporkan tanpa mencoba berdialog",score:4}],
    explanation:"Pencegahan radikalisme melalui dialog dan pembinaan."},
];

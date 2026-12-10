export const SKD_META = {
  id: "skd-demo-1",
  name: "Simulasi SKD CPNS (Paket Demo)",
  // Waktu total menit (standar 100 menit)
  durationMinutes: 100,
  sections: [
    { key: "TWK", name: "Tes Wawasan Kebangsaan (TWK)", pass: 65, correct: 5, wrong: 0, blank: 0 },
    { key: "TIU", name: "Tes Intelegensia Umum (TIU)", pass: 80, correct: 5, wrong: 0, blank: 0 },
    // TKP: skor 1-5 per soal, tidak ada salah/benar
    { key: "TKP", name: "Tes Karakteristik Pribadi (TKP)", pass: 166, min: 1, max: 5 },
  ],
};

// CATATAN: Ini paket demo (bukan soal resmi BKN). Soal bisa ditambah/import via JSON.
// Struktur soal SKD: {id,section,question,options:[{key,text,score?}], answer? (TWK/TIU), explanation?}
export const SKD_QUESTIONS = [
  // TWK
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

  // TIU
  { id:"TIU-1", section:"TIU", question:"Sinonim kata 'NARATIF' adalah ...", options:[
    {key:"A",text:"Prosa"},{key:"B",text:"Puisi"},{key:"C",text:"Deskriptif"},{key:"D",text:"Cerita"},{key:"E",text:"Ajakan"}],
    answer:"D", explanation:"Naratif berkaitan dengan penceritaan/cerita."},
  { id:"TIU-2", section:"TIU", question:"Antonim kata 'MAYORITAS' adalah ...", options:[
    {key:"A",text:"Minoritas"},{key:"B",text:"Pluralitas"},{key:"C",text:"Dominan"},{key:"D",text:"Banyak"},{key:"E",text:"Umum"}],
    answer:"A", explanation:"Lawan kata mayoritas adalah minoritas."},
  { id:"TIU-3", section:"TIU", question:"Deret: 2, 6, 12, 20, 30, ... Angka berikutnya adalah ...", options:[
    {key:"A",text:"40"},{key:"B",text:"42"},{key:"C",text:"44"},{key:"D",text:"46"},{key:"E",text:"48"}],
    answer:"B", explanation:"Pola selisih +4, +6, +8, +10, +12 => 30+12=42."},
  { id:"TIU-4", section:"TIU", question:"Jika semua A adalah B, dan sebagian B adalah C, maka ...", options:[
    {key:"A",text:"Semua A adalah C"},{key:"B",text:"Sebagian A adalah C"},{key:"C",text:"Sebagian C mungkin A"},{key:"D",text:"Tidak ada A yang C"},{key:"E",text:"Semua C adalah A"}],
    answer:"C", explanation:"Tidak bisa dipastikan A termasuk C, tetapi mungkin ada irisan."},
  { id:"TIU-5", section:"TIU", question:"Hasil dari 15% dari 240 adalah ...", options:[
    {key:"A",text:"24"},{key:"B",text:"30"},{key:"C",text:"36"},{key:"D",text:"42"},{key:"E",text:"48"}],
    answer:"C", explanation:"15/100 x 240 = 36."},
  { id:"TIU-6", section:"TIU", question:"Analogi: DOKTER : RUMAH SAKIT = GURU : ...", options:[
    {key:"A",text:"Buku"},{key:"B",text:"Sekolah"},{key:"C",text:"Murid"},{key:"D",text:"Kelas"},{key:"E",text:"Pelajaran"}],
    answer:"B", explanation:"Dokter bekerja di rumah sakit, guru bekerja di sekolah."},
  { id:"TIU-7", section:"TIU", question:"Jika 3x + 7 = 25, maka nilai x adalah ...", options:[
    {key:"A",text:"4"},{key:"B",text:"5"},{key:"C",text:"6"},{key:"D",text:"7"},{key:"E",text:"8"}],
    answer:"C", explanation:"3x=18, jadi x=6."},
  { id:"TIU-8", section:"TIU", question:"Sebuah pekerjaan dapat diselesaikan 6 orang dalam 10 hari. Jika dikerjakan 4 orang, waktu yang dibutuhkan adalah ...", options:[
    {key:"A",text:"12 hari"},{key:"B",text:"13 hari"},{key:"C",text:"15 hari"},{key:"D",text:"16 hari"},{key:"E",text:"18 hari"}],
    answer:"C", explanation:"Perbandingan berbalik: 6*10 = 4*t => t=15 hari."},
  { id:"TIU-9", section:"TIU", question:"Silogisme: Semua pegawai disiplin. Budi adalah pegawai. Kesimpulan: ...", options:[
    {key:"A",text:"Budi mungkin disiplin"},{key:"B",text:"Budi tidak disiplin"},{key:"C",text:"Budi disiplin"},{key:"D",text:"Semua disiplin adalah Budi"},{key:"E",text:"Tidak dapat disimpulkan"}],
    answer:"C", explanation:"Modus ponens: Budi termasuk pegawai sehingga disiplin."},
  { id:"TIU-10", section:"TIU", question:"Rata-rata dari 8, 10, 12, 14, 16 adalah ...", options:[
    {key:"A",text:"10"},{key:"B",text:"11"},{key:"C",text:"12"},{key:"D",text:"13"},{key:"E",text:"14"}],
    answer:"C", explanation:"(8+10+12+14+16)/5 = 60/5 = 12."},

  // TKP (skor 1-5, tidak ada kunci benar/salah tunggal; pilih yang paling sesuai)
  { id:"TKP-1", section:"TKP", question:"Anda mendapat keluhan warga tentang layanan yang lambat. Sikap Anda ...", options:[
    {key:"A",text:"Menjelaskan bahwa antrean memang panjang",score:2},
    {key:"B",text:"Meminta warga bersabar tanpa tindakan",score:1},
    {key:"C",text:"Mendengarkan keluhan, meminta maaf, dan mencari solusi percepatan layanan",score:5},
    {key:"D",text:"Menyalahkan rekan kerja lain",score:1},
    {key:"E",text:"Mencatat keluhan dan meneruskannya tanpa tindak lanjut",score:3}],
    explanation:"Fokus pada orientasi pelayanan dan solusi."},
  { id:"TKP-2", section:"TKP", question:"Tim Anda mendapat tugas mendadak dengan tenggat singkat. Anda akan ...", options:[
    {key:"A",text:"Menolak karena di luar rencana",score:1},
    {key:"B",text:"Mengerjakan sendiri agar cepat",score:3},
    {key:"C",text:"Membagi tugas, menyepakati prioritas, dan berkoordinasi aktif",score:5},
    {key:"D",text:"Menunggu arahan detail dulu tanpa inisiatif",score:2},
    {key:"E",text:"Mengerjakan seadanya yang penting selesai",score:2}],
    explanation:"Kolaborasi dan manajemen prioritas dinilai tinggi."},
  { id:"TKP-3", section:"TKP", question:"Anda menemukan kesalahan data pada laporan yang hampir dikirim. Anda ...", options:[
    {key:"A",text:"Mengabaikan karena kecil",score:1},
    {key:"B",text:"Segera memperbaiki, memverifikasi, lalu melaporkan ke atasan",score:5},
    {key:"C",text:"Menyuruh orang lain memperbaiki",score:2},
    {key:"D",text:"Memperbaiki tanpa verifikasi",score:3},
    {key:"E",text:"Menunda sampai diminta",score:1}],
    explanation:"Akuntabel dan teliti."},
  { id:"TKP-4", section:"TKP", question:"Rekan kerja memiliki cara berbeda yang lebih efisien. Anda ...", options:[
    {key:"A",text:"Mempertahankan cara lama",score:1},
    {key:"B",text:"Mempelajari dan mencoba menerapkan jika sesuai",score:5},
    {key:"C",text:"Merasa tersaingi dan menjaga jarak",score:1},
    {key:"D",text:"Menunggu diwajibkan atasan",score:2},
    {key:"E",text:"Mencoba sekadarnya",score:3}],
    explanation:"Adaptif dan mau belajar."},
  { id:"TKP-5", section:"TKP", question:"Saat melayani masyarakat, ada orang yang tidak paham prosedur online. Anda ...", options:[
    {key:"A",text:"Menyuruh membaca pengumuman",score:1},
    {key:"B",text:"Memandu langkah demi langkah dengan sabar",score:5},
    {key:"C",text:"Meminta datang lain hari",score:1},
    {key:"D",text:"Memberi tautan saja",score:2},
    {key:"E",text:"Mengarahkan ke petugas lain tanpa penjelasan",score:2}],
    explanation:"Berorientasi pelayanan."},
  { id:"TKP-6", section:"TKP", question:"Anda diminta mempelajari aplikasi baru untuk pekerjaan. Respons Anda ...", options:[
    {key:"A",text:"Menolak karena sudah nyaman dengan cara lama",score:1},
    {key:"B",text:"Mempelajari fitur penting yang dibutuhkan untuk tugas",score:4},
    {key:"C",text:"Mempelajari secara proaktif dan berbagi tips ke tim",score:5},
    {key:"D",text:"Menunggu pelatihan resmi saja",score:2},
    {key:"E",text:"Meminta rekan mengerjakan bagian Anda",score:1}],
    explanation:"Adaptif, kompeten, kolaboratif."},
  { id:"TKP-7", section:"TKP", question:"Atasan memberi kritik atas pekerjaan Anda. Anda ...", options:[
    {key:"A",text:"Membela diri tanpa mendengar",score:1},
    {key:"B",text:"Menerima, meminta masukan perbaikan, dan memperbaiki",score:5},
    {key:"C",text:"Menerima tapi tidak mengubah apa-apa",score:2},
    {key:"D",text:"Merasa kecewa dan mengurangi kinerja",score:1},
    {key:"E",text:"Meminta penjelasan lalu memperbaiki sebagian",score:4}],
    explanation:"Terbuka terhadap masukan dan akuntabel."},
  { id:"TKP-8", section:"TKP", question:"Ada konflik kecil antar rekan tim. Anda ...", options:[
    {key:"A",text:"Membiarkan agar selesai sendiri",score:1},
    {key:"B",text:"Memihak teman dekat",score:1},
    {key:"C",text:"Mengajak bicara baik-baik dan fokus pada tujuan kerja",score:5},
    {key:"D",text:"Melaporkan ke atasan tanpa mencoba mediasi",score:2},
    {key:"E",text:"Menghindari kedua pihak",score:2}],
    explanation:"Harmonis dan kolaboratif."},
  { id:"TKP-9", section:"TKP", question:"Anda memiliki ide perbaikan layanan. Anda ...", options:[
    {key:"A",text:"Menyimpannya karena takut ditolak",score:1},
    {key:"B",text:"Menyampaikan dengan data/contoh singkat kepada atasan/tim",score:5},
    {key:"C",text:"Mengeluh ke rekan tanpa usulan",score:1},
    {key:"D",text:"Menunggu forum formal saja",score:3},
    {key:"E",text:"Mencoba sendiri tanpa koordinasi",score:2}],
    explanation:"Inisiatif dan kolaboratif."},
  { id:"TKP-10", section:"TKP", question:"Saat jam pulang masih ada warga yang butuh bantuan mendesak. Anda ...", options:[
    {key:"A",text:"Langsung pulang karena jam kerja selesai",score:1},
    {key:"B",text:"Membantu menyelesaikan yang mendesak lalu mencatatnya",score:5},
    {key:"C",text:"Meminta datang besok",score:2},
    {key:"D",text:"Membantu sambil mengeluh",score:3},
    {key:"E",text:"Melempar ke satpam",score:1}],
    explanation:"Berorientasi pelayanan dengan tetap bertanggung jawab."},
];

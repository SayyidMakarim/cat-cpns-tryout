export const SKB_PACKS = [
  {
    id: "skb-ti-1",
    name: "SKB Pranata Komputer / TI (Paket Demo)",
    bidang: "Pranata Komputer / Teknologi Informasi",
    durationMinutes: 90,
    pass: 60, // persen (demo)
    description: "Paket demo SKB bidang TI/Pranata Komputer. Soal dapat ditambah/import.",
    questions: [
      { id:"SKB-TI-1", section:"SKB", question:"Model pengembangan perangkat lunak yang menekankan iterasi singkat dan umpan balik cepat adalah ...", options:[
        {key:"A",text:"Waterfall"},{key:"B",text:"Agile"},{key:"C",text:"Big Bang"},{key:"D",text:"V-Model"},{key:"E",text:"Spiral saja"}], answer:"B", explanation:"Agile menekankan iterasi singkat dan feedback berkelanjutan."},
      { id:"SKB-TI-2", section:"SKB", question:"Perintah SQL untuk mengambil data dari tabel adalah ...", options:[
        {key:"A",text:"GET"},{key:"B",text:"SELECT"},{key:"C",text:"PULL"},{key:"D",text:"FETCH ALL"},{key:"E",text:"SHOW DATA"}], answer:"B", explanation:"SELECT digunakan untuk mengambil data."},
      { id:"SKB-TI-3", section:"SKB", question:"HTTP status code 404 berarti ...", options:[
        {key:"A",text:"Unauthorized"},{key:"B",text:"Forbidden"},{key:"C",text:"Not Found"},{key:"D",text:"Server Error"},{key:"E",text:"Bad Gateway"}], answer:"C", explanation:"404 = resource tidak ditemukan."},
      { id:"SKB-TI-4", section:"SKB", question:"Prinsip CIA dalam keamanan informasi adalah ...", options:[
        {key:"A",text:"Control, Integrity, Access"},{key:"B",text:"Confidentiality, Integrity, Availability"},{key:"C",text:"Confidentiality, Identity, Authentication"},{key:"D",text:"Control, Identity, Availability"},{key:"E",text:"Compliance, Integrity, Access"}], answer:"B", explanation:"CIA = Confidentiality, Integrity, Availability."},
      { id:"SKB-TI-5", section:"SKB", question:"Git command untuk membuat branch baru dan langsung berpindah adalah ...", options:[
        {key:"A",text:"git branch new"},{key:"B",text:"git switch -c nama-branch"},{key:"C",text:"git new branch"},{key:"D",text:"git fork nama-branch"},{key:"E",text:"git make-branch"}], answer:"B", explanation:"git switch -c (atau git checkout -b) membuat dan pindah branch."},
      { id:"SKB-TI-6", section:"SKB", question:"Normalisasi database bertujuan utama untuk ...", options:[
        {key:"A",text:"Memperbesar ukuran tabel"},{key:"B",text:"Mengurangi redundansi dan anomali data"},{key:"C",text:"Menghapus primary key"},{key:"D",text:"Menghindari penggunaan index"},{key:"E",text:"Membuat semua tabel jadi satu"}], answer:"B", explanation:"Normalisasi mengurangi redundansi dan anomali."},
      { id:"SKB-TI-7", section:"SKB", question:"Protokol yang digunakan untuk mengamankan komunikasi web adalah ...", options:[
        {key:"A",text:"FTP"},{key:"B",text:"HTTP"},{key:"C",text:"HTTPS"},{key:"D",text:"SMTP"},{key:"E",text:"Telnet"}], answer:"C", explanation:"HTTPS menggunakan TLS untuk enkripsi."},
      { id:"SKB-TI-8", section:"SKB", question:"Dalam REST API, method yang tepat untuk memperbarui sebagian data resource adalah ...", options:[
        {key:"A",text:"GET"},{key:"B",text:"POST"},{key:"C",text:"PUT"},{key:"D",text:"PATCH"},{key:"E",text:"TRACE"}], answer:"D", explanation:"PATCH untuk update parsial; PUT umumnya mengganti seluruh resource."},
      { id:"SKB-TI-9", section:"SKB", question:"Komponen yang berfungsi menerjemahkan nama domain menjadi IP address adalah ...", options:[
        {key:"A",text:"DHCP"},{key:"B",text:"DNS"},{key:"C",text:"NTP"},{key:"D",text:"SMTP"},{key:"E",text:"SNMP"}], answer:"B", explanation:"DNS melakukan resolusi domain ke IP."},
      { id:"SKB-TI-10", section:"SKB", question:"Praktik backup yang baik mengikuti aturan 3-2-1, yang berarti ...", options:[
        {key:"A",text:"3 server, 2 admin, 1 password"},{key:"B",text:"3 salinan data, 2 media berbeda, 1 di lokasi offsite"},{key:"C",text:"3 kali sehari, 2 kali seminggu, 1 kali sebulan"},{key:"D",text:"3 database, 2 tabel, 1 schema"},{key:"E",text:"3 enkripsi, 2 firewall, 1 antivirus"}], answer:"B", explanation:"Aturan 3-2-1: 3 copies, 2 media types, 1 offsite."},
    ],
  },
];

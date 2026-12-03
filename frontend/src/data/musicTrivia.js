export const MUSIC_TRIVIA = [
  'Columbia Records memperkenalkan piringan hitam LP 33 1/3 RPM microgroove pada tahun 1948, menggantikan piringan 78 RPM berbahan lak yang rapuh dan berdurasi singkat.',
  'Standar kurva ekualisasi RIAA disepakati pada tahun 1954 agar frekuensi bass diperkecil saat pencetakan alur vinyl dan dipulihkan kembali oleh preamp pemutar.',
  'Sisi luar piringan hitam menyimpan detail frekuensi tinggi lebih jernih karena kecepatan linear jarum di tepi luar jauh lebih cepat dibanding dekat label tengah.',
  'Piringan single 7 inci berkecepatan 45 RPM pertama kali dirilis RCA Victor pada tahun 1949 dan memicu budaya jukebox serta tangga lagu radio modern.',
  'Urutan lagu pada album vinyl klasik dirancang berdasarkan dinamika sisi A dan sisi B, dengan lagu pembuka berenergi kuat dan penutup yang lebih reflektif.',
  'Istilah shoegaze muncul di pers musik Inggris akhir 1980-an karena para gitarisnya kerap menunduk menatap deretan pedal efek reverb dan distorsi di panggung.',
  'Fenomena psikologis reminiscence bump menunjukkan bahwa lagu yang kita dengar pada usia 12 hingga 22 tahun membentuk ikatan memori emosional paling kuat seumur hidup.',
  'Sensasi merinding saat mendengar harmoni atau perubahan kord tak terduga disebut frisson, yang dipicu pelepasan dopamin di pusat penghargaan otak.',
  'Teknik rekaman Wall of Sound yang dipelopori Phil Spector pada era 1960-an menumpuk banyak instrumen serupa di ruang gema agar terdengar megah di radio monofonik.',
  'Lagu dengan tempo sekitar 60 hingga 80 BPM cenderung menyelaraskan detak jantung pendengar ke ritme istirahat melalui mekanisme neural entrainment.',
  'Piringan hitam berwarna murni sebenarnya bening alami dari bahan polivinil klorida, sementara warna hitam pekat berasal dari campuran karbon penguat daya tahan alur.',
  'Durasi standar satu keping CD audio yakni 74 menit konon ditetapkan pada akhir 1970-an agar mampu memuat Simfoni ke-9 Beethoven secara utuh tanpa jeda.',
  'Dalam kurasi playlist editorial, transisi mulus antar-lagu tidak hanya bergantung pada kedekatan BPM, tetapi juga keselarasan tekstur vokal dan ruang frekuensi tengah.',
  'Kaset pita magnetik Compact Cassette diperkenalkan oleh Philips pada tahun 1963 untuk dikte suara sebelum melahirkan budaya mixtape personal di seluruh dunia.',
  'Efek earworm atau melodi yang terus terngiang di kepala paling sering dipicu oleh interval nada berulang dengan lonjakan ritme kecil yang tak lazim.',
  'Musik instrumental tanpa vokal terbukti lebih efektif menjaga konsentrasi membaca dan menulis karena tidak berebut kapasitas memori kerja verbal di otak.',
  'Pada era 1950-an hingga 1960-an, banyak studio seperti Motown sengaja memeriksa hasil akhir mixing melalui pengeras suara kecil menyerupai radio mobil.',
  'Piringan vinyl audiophile berbobot 180 gram tidak memiliki alur suara yang lebih lebar, namun ketebalannya meredam getaran mikro pada piringan pemutar.',
  'Pergeseran menuju kompresi dinamika berlebih sejak dekade 1990-an dikenal sebagai Loudness War, yang membuat rekaman terdengar keras tetapi cepat melelahkan telinga.',
  'Lagu pembuka playlist memegang peran krusial dalam 15 detik pertama untuk menetapkan ekspektasi genre, palet instrumen, dan temperatur suasana bagi pendengar.',
  'Nada minor secara lintas budaya sering diasosiasikan dengan nuansa kontemplatif, namun bila dipadukan tempo cepat tetap mampu memicu rasa euforia hangat.',
  'Synthesizer analog legendaris Moog pertama kali dipamerkan Robert Moog pada tahun 1964 dan mengubah lanskap musik elektronik, rock progresif, hingga pop modern.',
  'Ruang gema fisik bawah tanah di studio Capitol Records dirancang oleh gitaris Les Paul pada tahun 1956 untuk menciptakan pantulan vokal alami sebelum era reverb digital.',
  'Pendengar cenderung menilai sebuah playlist lebih kohesif apabila selisih tingkat danceability antar-lagu berurutan dijaga tetap landai tanpa lonjakan mendadak.',
  'Sampling digital awal pada mesin drum seperti LinnDrum dan Akai MPC di dekade 1980-an meletakkan fondasi ritmik bagi hip hop, R&B kontemporer, dan bedroom pop.',
  'Rekaman stereofonik komersial pada piringan hitam baru dipasarkan secara luas pada tahun 1958 dengan memahat dua sinyal terpisah di dinding kiri dan kanan satu alur.',
  'Kebiasaan mendengarkan satu lagu yang sama berulang-ulang berkaitan erat dengan kebutuhan otak akan rasa aman, prediktabilitas melodi, dan regulasi suasana hati.',
  'Di skena independen Indonesia, perpaduan lirik puitis sehari-hari dengan aransemen dream pop dan folk akustik melahirkan gelombang kurasi playlist lokal yang khas sejak dekade 2010-an.',
  'Mastering khusus untuk piringan hitam wajib memusatkan frekuensi sub-bass ke posisi mono agar jarum pemutar tidak melompat keluar dari alur fisik piringan.',
  'Menempatkan satu lagu bertekstur sedikit berbeda di sepertiga akhir playlist merupakan teknik kurator klasik untuk menyegarkan perhatian pendengar tanpa merusak mood inti.',
];

export function pickRandomTrivia(count = 5, sourceList = MUSIC_TRIVIA) {
  const pool = Array.isArray(sourceList) ? [...sourceList] : [];
  for (let i = pool.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool.slice(0, Math.max(1, Math.min(count, pool.length)));
}

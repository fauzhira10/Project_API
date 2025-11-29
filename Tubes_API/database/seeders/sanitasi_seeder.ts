import Category from '#models/categories'
import Quiz from '#models/quiz'

export default class SanitasiSeeder {
  async run() {
    // Seed Categories
    const categories = [
      {
        name: 'Sanitasi Dasar',
        description: 'Pengenalan dasar tentang sanitasi dan kebersihan',
        content: `Sanitasi adalah upaya kesehatan dengan cara memelihara dan melindungi kebersihan lingkungan dari subjeknya. Sanitasi dasar meliputi:

1. Air Bersih
   - Sumber air yang aman
   - Pengolahan air minum
   - Penyimpanan air yang higienis

2. Jamban Sehat
   - Jamban dengan septic tank
   - Jarak minimal 10 meter dari sumber air
   - Lantai tidak licin dan mudah dibersihkan

3. Pengelolaan Sampah
   - Pemilahan sampah organik dan anorganik
   - Tempat sampah tertutup
   - Pengangkutan sampah rutin

4. Saluran Pembuangan Air Limbah (SPAL)
   - Saluran tertutup
   - Tidak mencemari sumber air
   - Mengalir lancar`,
      },
      {
        name: 'Cuci Tangan Pakai Sabun',
        description: 'Pentingnya mencuci tangan dengan sabun',
        content: `Cuci Tangan Pakai Sabun (CTPS) adalah salah satu tindakan sanitasi dengan membersihkan tangan dan jari-jemari menggunakan air dan sabun.

Waktu Penting Cuci Tangan:
1. Sebelum makan
2. Sebelum menyiapkan makanan
3. Setelah buang air besar/kecil
4. Setelah memegang hewan
5. Setelah batuk/bersin

6 Langkah Cuci Tangan:
1. Basahi tangan dengan air mengalir
2. Tuangkan sabun secukupnya
3. Gosok telapak tangan
4. Gosok punggung tangan dan sela jari
5. Gosok ujung jari dan kuku
6. Bilas dengan air mengalir dan keringkan`,
      },
      {
        name: 'Pengelolaan Sampah',
        description: 'Cara mengelola sampah dengan benar',
        content: `Pengelolaan sampah yang baik sangat penting untuk kesehatan lingkungan.

Jenis Sampah:
1. Sampah Organik (basah)
   - Sisa makanan, daun, ranting
   - Dapat dijadikan kompos
   
2. Sampah Anorganik (kering)
   - Plastik, kertas, logam, kaca
   - Dapat didaur ulang

3. Sampah B3 (Bahan Berbahaya Beracun)
   - Baterai, lampu neon, obat kadaluarsa
   - Perlu penanganan khusus

Prinsip 3R:
- Reduce (Mengurangi)
- Reuse (Menggunakan kembali)
- Recycle (Mendaur ulang)`,
      },
    ]

    await Category.insertMany(categories)
    console.log('✅ Categories seeded')

    // Seed Quiz (Kuisioner)
    const quizzes = [
      {
        question: 'Apa yang dimaksud dengan sanitasi?',
        answer: 'Sanitasi adalah upaya kesehatan dengan cara memelihara dan melindungi kebersihan lingkungan dari subjeknya.',
      },
      {
        question: 'Berapa jarak minimal jamban dari sumber air?',
        answer: 'Jarak minimal jamban dari sumber air adalah 10 meter untuk mencegah kontaminasi air.',
      },
      {
        question: 'Apa kepanjangan dari SPAL?',
        answer: 'SPAL adalah Saluran Pembuangan Air Limbah.',
      },
      {
        question: 'Sebutkan 4 komponen sanitasi dasar!',
        answer: 'Komponen sanitasi dasar meliputi: 1) Air bersih, 2) Jamban sehat, 3) Pengelolaan sampah, 4) Saluran Pembuangan Air Limbah (SPAL).',
      },
      {
        question: 'Kapan waktu penting untuk mencuci tangan?',
        answer: 'Waktu penting mencuci tangan: sebelum makan, sebelum menyiapkan makanan, setelah buang air besar/kecil, setelah memegang hewan, dan setelah batuk/bersin.',
      },
      {
        question: 'Berapa langkah cuci tangan yang benar?',
        answer: '6 langkah cuci tangan yang benar: 1) Basahi tangan dengan air mengalir, 2) Tuangkan sabun, 3) Gosok telapak tangan, 4) Gosok punggung tangan dan sela jari, 5) Gosok ujung jari dan kuku, 6) Bilas dan keringkan.',
      },
      {
        question: 'Mengapa harus menggunakan sabun saat mencuci tangan?',
        answer: 'Sabun dapat membunuh kuman dan bakteri yang menempel di tangan. Air saja tidak cukup efektif untuk membersihkan kuman.',
      },
      {
        question: 'Bagian tangan mana yang sering terlupakan saat mencuci tangan?',
        answer: 'Bagian yang sering terlupakan adalah ujung jari dan kuku, karena di bagian ini banyak kuman yang bersembunyi.',
      },
      {
        question: 'Apa kepanjangan dari 3R dalam pengelolaan sampah?',
        answer: '3R adalah Reduce (Mengurangi), Reuse (Menggunakan kembali), dan Recycle (Mendaur ulang).',
      },
      {
        question: 'Sebutkan jenis-jenis sampah!',
        answer: 'Jenis sampah: 1) Sampah organik (sisa makanan, daun), 2) Sampah anorganik (plastik, kertas, logam, kaca), 3) Sampah B3 (baterai, lampu neon, obat kadaluarsa).',
      },
      {
        question: 'Apa yang dapat dilakukan dengan sampah organik?',
        answer: 'Sampah organik dapat dijadikan kompos yang berguna untuk menyuburkan tanaman.',
      },
      {
        question: 'Apa kepanjangan dari B3 dan mengapa perlu penanganan khusus?',
        answer: 'B3 adalah Bahan Berbahaya Beracun. Perlu penanganan khusus karena dapat mencemari lingkungan dan membahayakan kesehatan manusia.',
      },
    ]

    await Quiz.insertMany(quizzes)
    console.log('✅ Quiz seeded')
  }
}

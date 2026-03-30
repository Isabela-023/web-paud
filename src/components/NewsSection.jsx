export default function NewsSection() {
    const newsItems = [
        {
            id: 1,
            title: 'Program Pembelajaran Inovatif Diluncurkan',
            date: '28 Maret 2026',
            category: 'Pengumuman',
            image: 'placeholder',
            excerpt: 'Kami dengan bangga mengumumkan peluncuran program pembelajaran inovatif terbaru untuk anak-anak usia dini.'
        },
        {
            id: 2,
            title: 'Workshop Orang Tua Mendapat Antusiasme Tinggi',
            date: '25 Maret 2026',
            category: 'Event',
            image: 'placeholder',
            excerpt: 'Lebih dari 100 orang tua menghadiri workshop tentang perkembangan anak usia dini minggu lalu.'
        },
        {
            id: 3,
            title: 'Prestasi PAUD Minut di Ajang Nasional',
            date: '20 Maret 2026',
            category: 'Berita',
            image: 'placeholder',
            excerpt: 'Peserta didik kami berhasil meraih penghargaan di kompetisi seni dan budaya tingkat nasional.'
        }
    ]

    return (
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
            <div className="max-w-7xl mx-auto">
                {/* Section Header */}
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                        Berita & Updates
                    </h2>
                    <p className="text-xl text-gray-600">
                        Ikuti perkembangan dan kegiatan terbaru kami
                    </p>
                </div>

                {/* News Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {newsItems.map((news) => (
                        <div
                            key={news.id}
                            className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
                        >
                            {/* Image Placeholder */}
                            <div className="h-48 bg-gray-300 flex items-center justify-center">
                                <div className="text-center">
                                    <p className="text-gray-600 font-semibold">Image Placeholder</p>
                                </div>
                            </div>

                            {/* Content */}
                            <div className="p-6">
                                <div className="flex items-center justify-between mb-3">
                                    <span className="text-sm font-semibold text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
                                        {news.category}
                                    </span>
                                    <span className="text-sm text-gray-500">{news.date}</span>
                                </div>

                                <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2">
                                    {news.title}
                                </h3>

                                <p className="text-gray-600 mb-4 line-clamp-2">
                                    {news.excerpt}
                                </p>

                                <button className="text-blue-600 font-semibold hover:text-blue-700 transition-colors">
                                    Baca Selengkapnya →
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                {/* View All Button */}
                <div className="text-center mt-12">
                    <button className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
                        Lihat Semua Berita
                    </button>
                </div>
            </div>
        </section>
    )
}

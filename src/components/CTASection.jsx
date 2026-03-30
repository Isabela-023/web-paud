export default function CTASection() {
    return (
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-linear-to-r from-blue-600 to-indigo-600">
            <div className="max-w-7xl mx-auto text-center">
                <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                    Bergabunglah dengan Kami
                </h2>
                <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
                    Daftarkan anak Anda sekarang dan biarkan mereka tumbuh dan berkembang dalam lingkungan yang mendukung dan penuh peluang.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <button className="bg-white text-blue-600 px-8 py-4 rounded-lg font-bold hover:bg-gray-100 transition-colors shadow-lg">
                        Daftar Sekarang
                    </button>
                    <button className="border-2 border-white text-white px-8 py-4 rounded-lg font-bold hover:bg-white hover:text-blue-600 transition-colors">
                        Jadwalkan Kunjungan
                    </button>
                </div>
            </div>
        </section>
    )
}

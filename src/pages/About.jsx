import strukturOrganisasi from '../assets/images/struktur-organisasi.svg'

export default function About() {
    return (
        <>
            <div className="pt-28 min-h-screen bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                    {/* Header */}
                    <div className="text-center mb-16">
                        <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
                            Tentang PKG PAUD Minut
                        </h1>
                        <p className="text-xl text-gray-600">
                            Pusat Kegiatan Gugus PAUD Minahasa Utara
                        </p>
                    </div>

                    {/* Main Content Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-16">
                        {/* Left Image Placeholder */}
                        <div className="h-96 bg-gray-200 rounded-lg shadow-lg flex items-center justify-center">
                            <div className="text-center">
                                <p className="text-gray-500 text-lg font-semibold">About Image Placeholder</p>
                                <p className="text-gray-400">600 x 400px</p>
                            </div>
                        </div>

                        {/* Right Content */}
                        <div className="space-y-6">
                            <div>
                                <h2 className="text-3xl font-bold text-gray-900 mb-4">Visi Kami</h2>
                                <p className="text-gray-600 leading-relaxed">
                                    Menjadi pusat kegiatan PAUD terdepan yang mengembangkan potensi anak usia dini secara holistik dengan memberikan pendidikan berkualitas dan lingkungan yang mendukung pertumbuhan optimal.
                                </p>
                            </div>

                            <div>
                                <h2 className="text-3xl font-bold text-gray-900 mb-4">Misi Kami</h2>
                                <p className="text-gray-600 leading-relaxed">
                                    Menyediakan program pembelajaran yang inovatif, inklusif, dan berkelanjutan untuk mendukung perkembangan kognitif, sosial, emosional, dan fisik anak-anak usia dini.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Content Placeholder */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 py-16 border-t border-gray-200">
                        <div className="bg-blue-50 p-8 rounded-lg">
                            <div className="text-4xl font-bold text-blue-600 mb-2">50+</div>
                            <p className="text-gray-600">Anak-anak Didik</p>
                        </div>
                        <div className="bg-green-50 p-8 rounded-lg">
                            <div className="text-4xl font-bold text-green-600 mb-2">15+</div>
                            <p className="text-gray-600">Program Pendidikan</p>
                        </div>
                        <div className="bg-purple-50 p-8 rounded-lg">
                            <div className="text-4xl font-bold text-purple-600 mb-2">10+</div>
                            <p className="text-gray-600">Staff Profesional</p>
                        </div>
                    </div>

                    {/* Struktur Organisasi Section */}
                    <div className="py-16 border-t border-gray-200">
                        <h2 className="text-4xl font-bold text-gray-900 mb-8 text-center">Struktur Organisasi</h2>
                        <div className="flex justify-center">
                            <img
                                src={strukturOrganisasi}
                                alt="Struktur Organisasi PKG PAUD Minut"
                                className="max-w-full h-auto"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

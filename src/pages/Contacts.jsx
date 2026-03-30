export default function Contacts() {
    return (
        <>
            <div className="pt-28 min-h-screen bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                    {/* Header */}
                    <div className="text-center mb-16">
                        <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
                            Hubungi Kami
                        </h1>
                        <p className="text-xl text-gray-600">
                            Kami siap membantu dan menjawab pertanyaan Anda
                        </p>
                    </div>

                    {/* Contact Content */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                        {/* Contact Form Placeholder */}
                        <div className="bg-gray-50 p-8 rounded-lg">
                            <h2 className="text-2xl font-bold text-gray-900 mb-6">Kirim Pesan</h2>
                            <form className="space-y-4">
                                <div>
                                    <label className="block text-gray-700 font-semibold mb-2">Nama</label>
                                    <input
                                        type="text"
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                                        placeholder="Your Name"
                                    />
                                </div>
                                <div>
                                    <label className="block text-gray-700 font-semibold mb-2">Email</label>
                                    <input
                                        type="email"
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                                        placeholder="Your Email"
                                    />
                                </div>
                                <div>
                                    <label className="block text-gray-700 font-semibold mb-2">Pesan</label>
                                    <textarea
                                        rows="5"
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                                        placeholder="Your Message"
                                    ></textarea>
                                </div>
                                <button
                                    type="submit"
                                    className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
                                >
                                    Kirim Pesan
                                </button>
                            </form>
                        </div>

                        {/* Contact Information */}
                        <div className="space-y-8">
                            <div className="bg-white p-6 rounded-lg shadow-lg">
                                <h3 className="text-xl font-bold text-gray-900 mb-4">📍 Alamat</h3>
                                <p className="text-gray-600">
                                    Jl. Pendidikan No. 123<br />
                                    Minahasa Utara, Sulawesi Utara<br />
                                    Indonesia
                                </p>
                            </div>

                            <div className="bg-white p-6 rounded-lg shadow-lg">
                                <h3 className="text-xl font-bold text-gray-900 mb-4">📞 Telepon</h3>
                                <p className="text-gray-600">
                                    +62-XXX-XXXX-XXXX<br />
                                    +62-XXX-XXXX-XXXX
                                </p>
                            </div>

                            <div className="bg-white p-6 rounded-lg shadow-lg">
                                <h3 className="text-xl font-bold text-gray-900 mb-4">✉️ Email</h3>
                                <p className="text-gray-600">
                                    info@paudminut.id<br />
                                    contact@paudminut.id
                                </p>
                            </div>

                            <div className="bg-white p-6 rounded-lg shadow-lg">
                                <h3 className="text-xl font-bold text-gray-900 mb-4">⏰ Jam Operasional</h3>
                                <p className="text-gray-600">
                                    Senin - Jumat: 07:00 - 17:00<br />
                                    Sabtu: 07:00 - 12:00<br />
                                    Minggu: Tutup
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Map Placeholder */}
                    <div className="mt-16">
                        <h2 className="text-3xl font-bold text-gray-900 mb-8">Lokasi Kami</h2>
                        <div className="w-full h-96 bg-gray-300 rounded-lg shadow-lg flex items-center justify-center">
                            <div className="text-center">
                                <p className="text-gray-600 text-lg font-semibold">Map Placeholder</p>
                                <p className="text-gray-500">Full Width Map</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

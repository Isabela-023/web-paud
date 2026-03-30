export default function HeroSection() {
    return (
        <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-linear-to-r from-blue-50 to-indigo-50">
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                    {/* Left Content */}
                    <div className="space-y-6">
                        <h1 className="text-5xl md:text-6xl font-bold !text-black leading-tight">
                            PKG <span className="text-blue-600">PAUD</span> MINUT
                        </h1>
                        <p className="text-xl text-gray-600">
                            Pusat Kegiatan Gugus PAUD Minahasa Utara
                        </p>
                        <p className="text-lg text-gray-500 leading-relaxed">
                            Kami berkomitmen untuk mendukung perkembangan optimal anak-anak usia dini melalui program pembelajaran yang berkualitas dan inklusif.
                        </p>

                        {/* Buttons */}
                        <div className="flex flex-col sm:flex-row gap-4 pt-4">
                            <button className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors shadow-lg">
                                Get Started
                            </button>
                            <button className="border-2 border-blue-600 text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors">
                                Learn More
                            </button>
                        </div>
                    </div>

                    {/* Right Image Placeholder */}
                    <div className="flex justify-center">
                        <div className="w-full h-96 bg-gray-200 rounded-lg shadow-lg flex items-center justify-center">
                            <div className="text-center">
                                <p className="text-gray-500 text-lg font-semibold">Hero Image Placeholder</p>
                                <p className="text-gray-400">600 x 400px</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

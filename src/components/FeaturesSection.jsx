export default function FeaturesSection() {
    const features = [
        {
            id: 1,
            icon: '🎓',
            title: 'Pendidikan Berkualitas',
            description: 'Program pembelajaran yang dirancang khusus untuk perkembangan optimal anak usia dini'
        },
        {
            id: 2,
            icon: '👨‍👩‍👧‍👦',
            title: 'Lingkungan Keluarga',
            description: 'Kami menciptakan suasana yang hangat dan mendukung bagi setiap anak'
        },
        {
            id: 3,
            icon: '🌱',
            title: 'Pertumbuhan Holistik',
            description: 'Mengembangkan aspek kognitif, sosial, emosional, dan fisik anak'
        },
        {
            id: 4,
            icon: '💡',
            title: 'Inovasi Pembelajaran',
            description: 'Menggunakan metode pembelajaran modern dan teknologi terkini'
        }
    ]

    return (
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
            <div className="max-w-7xl mx-auto">
                {/* Section Header */}
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                        Keunggulan Kami
                    </h2>
                    <p className="text-xl text-gray-600">
                        Komitmen kami untuk memberikan yang terbaik bagi anak-anak
                    </p>
                </div>

                {/* Features Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {features.map((feature) => (
                        <div
                            key={feature.id}
                            className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow text-center"
                        >
                            <div className="text-5xl mb-4">{feature.icon}</div>
                            <h3 className="text-xl font-bold text-gray-900 mb-3">
                                {feature.title}
                            </h3>
                            <p className="text-gray-600">
                                {feature.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

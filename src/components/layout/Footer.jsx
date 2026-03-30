import { Link } from 'react-router-dom'

export default function Footer() {
    return (
        <footer className="bg-gray-900 text-white py-12 mt-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
                    {/* About Section */}
                    <div>
                        <h3 className="text-xl font-bold mb-4">PKG PAUD Minut</h3>
                        <p className="text-gray-400">
                            Pusat Kegiatan Gugus PAUD Minahasa Utara
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-xl font-bold mb-4">Quick Links</h3>
                        <ul className="space-y-2">
                            <li>
                                <Link to="/" className="text-gray-400 hover:text-white transition">
                                    Home
                                </Link>
                            </li>
                            <li>
                                <Link to="/about" className="text-gray-400 hover:text-white transition">
                                    About
                                </Link>
                            </li>
                            <li>
                                <Link to="/contacts" className="text-gray-400 hover:text-white transition">
                                    Contacts
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Contact Section */}
                    <div>
                        <h3 className="text-xl font-bold mb-4">Contact</h3>
                        <p className="text-gray-400">
                            Email: info@paudminut.id
                        </p>
                        <p className="text-gray-400">
                            Phone: +62-XXX-XXXX-XXXX
                        </p>
                    </div>
                </div>

                <div className="border-t border-gray-800 pt-8">
                    <p className="text-center text-gray-400">
                        &copy; 2026 PKG PAUD Minut. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    )
}

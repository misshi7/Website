import { Link } from 'react-router-dom';

export default function Footer() {
    return (
        <footer className="bg-zinc-950 text-gray-400 border-t border-yellow-900/30">
            <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">

                    {/* Brand */}
                    <div>
                        <h3 className="text-2xl font-bold text-white mb-4">
                            IRON <span className="text-yellow-500">THRONE</span>
                        </h3>
                        <p className="text-sm">
                            Forging champions in the heart of Islamabad.
                            Premium equipment, elite trainers, and a community of iron.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-lg font-semibold text-white mb-4 uppercase tracking-wider">Quick Links</h4>
                        <ul className="space-y-2">
                            <li><Link to="/diet-plans" className="hover:text-yellow-500 transition-colors">Diet Plans</Link></li>
                            <li><Link to="/trainers" className="hover:text-yellow-500 transition-colors">Our Trainers</Link></li>
                            <li><Link to="/membership" className="hover:text-yellow-500 transition-colors">Memberships</Link></li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="text-lg font-semibold text-white mb-4 uppercase tracking-wider">Contact</h4>
                        <ul className="space-y-2 text-sm">
                            <li>F-7 Markaz, Islamabad</li>
                            <li>+92 300 1234567</li>
                            <li>info@ironthrone.pk</li>
                            <li className="flex justify-center md:justify-start space-x-4 mt-4">
                                {/* Social Icons Placeholder */}
                                <a href="#" className="text-gray-400 hover:text-yellow-500">
                                    <span className="sr-only">Instagram</span>
                                    IG
                                </a>
                                <a href="#" className="text-gray-400 hover:text-yellow-500">
                                    <span className="sr-only">Facebook</span>
                                    FB
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="mt-8 border-t border-gray-800 pt-8 text-center">
                    <p className="text-xs text-gray-500">
                        &copy; {new Date().getFullYear()} Iron Throne Fitness. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
}

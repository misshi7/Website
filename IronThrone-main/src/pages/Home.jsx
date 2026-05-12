import { Link } from 'react-router-dom';

export default function Home() {
    return (
        <div className="bg-gray-900 text-white">
            {/* Hero Section */}
            <section className="relative h-screen flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 bg-black/60 z-10"></div>
                <div
                    className="absolute inset-0 bg-cover bg-center z-0"
                    style={{ backgroundImage: "url('https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1470&auto=format&fit=crop')" }}
                ></div>

                <div className="relative z-20 text-center px-4 max-w-4xl mx-auto">
                    <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-4">
                        WELCOME TO <span className="text-yellow-500">IRON THRONE</span>
                    </h1>
                    <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-2xl mx-auto">
                        The premier fitness destination in Islamabad. Where elite equipment meets expert guidance.
                    </p>
                    <Link
                        to="/membership"
                        className="inline-block bg-yellow-600 hover:bg-yellow-500 text-black font-bold py-4 px-10 rounded-full transition-all transform hover:scale-105 shadow-lg shadow-yellow-500/20"
                    >
                        JOIN NOW
                    </Link>
                </div>
            </section>

            {/* Location Banner */}
            <section className="bg-zinc-900 py-16 border-b border-gray-800">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-3xl font-bold mb-4">LOCATED IN THE HEART OF ISLAMABAD</h2>
                    <p className="text-gray-400 mb-8">F-7 Markaz, near the iconic landmarks. Easy access, premium location.</p>
                    <div className="w-full h-64 bg-gray-800 rounded-lg overflow-hidden relative">
                        {/* Google Maps Embed Placeholder - using iframe for F-7 Markaz */}
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d13276.027663459635!2d73.05367655!3d33.72591655!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38dfbf848c772c7d%3A0xb304c55359250af7!2sF-7%20Markaz%20F%207%20Markaz%20F-7%2C%20Islamabad%2C%20Islamabad%20Capital%20Territory!5e0!3m2!1sen!2s!4v1709200000000!5m2!1sen!2s"
                            width="100%"
                            height="100%"
                            style={{ border: 0 }}
                            allowFullScreen=""
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                        ></iframe>
                    </div>
                </div>
            </section>

            {/* Facilities Grid */}
            <section className="py-20 bg-black">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-bold text-white mb-4">WORLD CLASS <span className="text-yellow-500">FACILITIES</span></h2>
                        <p className="text-gray-400">Experience fitness luxury like never before.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        <FacilityCard
                            title="Imported Technogym Equipment"
                            desc="Train on the same machines used by Olympians. Biomechanically perfect movement."
                            icon="🏋️‍♂️"
                        />
                        <FacilityCard
                            title="Steam & Sauna"
                            desc="Recover in style. Our spa-grade steam and sauna rooms are perfect post-workout."
                            icon="🧖"
                        />
                        <FacilityCard
                            title="Valet Parking"
                            desc="Hassle-free arrival. Step out of your car and straight into your workout."
                            icon="🚗"
                        />
                        <FacilityCard
                            title="Executive Lockers"
                            desc="Spacious, secure, and private lockers with keycard access."
                            icon="🔒"
                        />
                        <FacilityCard
                            title="Juice Bar & Café"
                            desc="Refuel with organic protein shakes and healthy snacks."
                            icon="🥤"
                        />
                        <FacilityCard
                            title="Certified Trainers"
                            desc="Guidance from the best in the industry. Personalized plans for guaranteed results."
                            icon="🏆"
                        />
                    </div>
                </div>
            </section>
        </div>
    );
}

function FacilityCard({ title, desc, icon }) {
    return (
        <div className="bg-zinc-900 p-8 rounded-xl border border-gray-800 hover:border-yellow-600/50 transition-all hover:transform hover:-translate-y-2 group">
            <div className="text-4xl mb-4 group-hover:scale-110 transition-transform">{icon}</div>
            <h3 className="text-xl font-bold text-white mb-3 group-hover:text-yellow-500 transition-colors">{title}</h3>
            <p className="text-gray-400 text-sm leading-relaxed">{desc}</p>
        </div>
    );
}

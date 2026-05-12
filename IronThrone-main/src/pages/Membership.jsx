import { useState } from 'react';
import PaymentModal from '../components/PaymentModal';

const pricingData = {
    normal: [
        { title: 'Monthly', price: '10,000', period: '/mo', features: ['Gym Access', 'Cardio Zone', 'General Locker', 'Free Wifi'] },
        { title: '6 Months', price: '50,000', period: '/6mo', features: ['Gym Access', 'Cardio Zone', 'General Locker', 'Free Wifi', '1 Free PT Session'] },
        { title: 'Yearly', price: '90,000', period: '/yr', features: ['Gym Access', 'Cardio Zone', 'General Locker', 'Free Wifi', '3 Free PT Sessions', 'Free T-Shirt'] },
    ],
    pro: [
        { title: 'Monthly Pro', price: '15,000', period: '/mo', features: ['All Normal Features', 'Executive Locker', 'Towel Service', 'Steam & Sauna Access', 'Freeze Policy (7 Days)'] },
        { title: '6 Months Pro', price: '75,000', period: '/6mo', features: ['All Normal Features', 'Executive Locker', 'Towel Service', 'Steam & Sauna Access', 'Freeze Policy (30 Days)', '5 Free PT Sessions'] },
        { title: 'Yearly Pro', price: '135,000', period: '/yr', features: ['All Normal Features', 'Executive Locker', 'Towel Service', 'Steam & Sauna Access', 'Unlimited Freeze', '10 Free PT Sessions', 'Nutrition Plan'] },
    ]
};

export default function Membership() {
    const [isPro, setIsPro] = useState(false);
    const [selectedPlan, setSelectedPlan] = useState(null);

    const currentPlans = isPro ? pricingData.pro : pricingData.normal;

    return (
        <div className="min-h-screen bg-gray-900 py-12 px-4 sm:px-6 lg:px-8 relative">
            <PaymentModal
                isOpen={!!selectedPlan}
                onClose={() => setSelectedPlan(null)}
                plan={selectedPlan}
            />

            <div className="max-w-7xl mx-auto text-center">
                <h1 className="text-4xl font-bold text-white mb-4">INVEST IN <span className="text-yellow-500">YOURSELF</span></h1>
                <p className="text-gray-400 mb-8">Transparent pricing. No hidden fees. Join the elite.</p>

                {/* Toggle Switch */}
                <div className="flex justify-center items-center mb-16 space-x-4">
                    <span className={`text-lg font-bold ${!isPro ? 'text-white' : 'text-gray-500'}`}>STANDARD</span>
                    <button
                        onClick={() => setIsPro(!isPro)}
                        className={`relative inline-flex h-8 w-16 items-center rounded-full transition-colors focus:outline-none ${isPro ? 'bg-yellow-500' : 'bg-gray-600'}`}
                    >
                        <span
                            className={`inline-block h-6 w-6 transform rounded-full bg-white transition-transform ${isPro ? 'translate-x-9' : 'translate-x-1'}`}
                        />
                    </button>
                    <span className={`text-lg font-bold ${isPro ? 'text-yellow-500' : 'text-gray-500'}`}>PRO</span>
                </div>

                {/* Pricing Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {currentPlans.map((plan, index) => (
                        <div
                            key={index}
                            className={`relative bg-zinc-900 rounded-2xl p-8 border ${isPro ? 'border-yellow-600/50' : 'border-gray-800'} hover:transform hover:-translate-y-2 transition-all duration-300 shadow-xl`}
                        >
                            {index === 1 && (
                                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-yellow-500 text-black px-4 py-1 rounded-full text-sm font-bold shadow-lg">
                                    MOST POPULAR
                                </div>
                            )}

                            <h3 className="text-xl font-bold text-gray-300 mb-2">{plan.title}</h3>
                            <div className="flex justify-center items-baseline mb-6">
                                <span className="text-xl align-top text-gray-400">PKR</span>
                                <span className={`text-5xl font-extrabold ${isPro ? 'text-yellow-500' : 'text-white'}`}>{plan.price}</span>
                                <span className="text-gray-500 ml-1">{plan.period}</span>
                            </div>

                            <ul className="text-left space-y-4 mb-8 text-gray-400 text-sm">
                                {plan.features.map((feature, i) => (
                                    <li key={i} className="flex items-start">
                                        <span className="text-yellow-500 mr-2">✓</span>
                                        {feature}
                                    </li>
                                ))}
                            </ul>

                            <button
                                onClick={() => setSelectedPlan(plan)}
                                className={`block w-full py-4 rounded-lg font-bold transition-all cursor-pointer ${isPro
                                        ? 'bg-gradient-to-r from-yellow-600 to-yellow-500 text-black hover:from-yellow-500 hover:to-yellow-400'
                                        : 'bg-gray-800 text-white hover:bg-gray-700'
                                    }`}
                            >
                                CHOOSE PLAN
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

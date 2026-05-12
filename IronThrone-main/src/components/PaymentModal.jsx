import { useState, useEffect } from 'react';

export default function PaymentModal({ isOpen, onClose, plan }) {
    const [step, setStep] = useState(1); // 1: Select Method, 2: Enter Details, 3: Processing, 4: Success
    const [selectedMethod, setSelectedMethod] = useState('');
    const [details, setDetails] = useState({});

    useEffect(() => {
        if (isOpen) {
            setStep(1);
            setSelectedMethod('');
            setDetails({});
        }
    }, [isOpen]);

    if (!isOpen) return null;

    const handleMethodSelect = (method) => {
        setSelectedMethod(method);
        setStep(2);
    };

    const handlePaymentSubmit = (e) => {
        e.preventDefault();
        setStep(3);

        // Simulate 5-second processing
        setTimeout(() => {
            setStep(4);
        }, 5000);
    };

    const handleClose = () => {
        onClose();
        setStep(1);
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fade-in">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-black/80 backdrop-blur-md transition-opacity"
                onClick={step === 4 ? handleClose : undefined}
            ></div>

            {/* Glass Modal */}
            <div className="relative w-full max-w-lg bg-zinc-900/50 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl text-white overflow-hidden">

                {/* Dynamic Header */}
                {step < 3 && (
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="text-2xl font-bold">
                            {step === 1 ? 'Select Payment Method' : 'Enter Details'}
                        </h3>
                        <button onClick={onClose} className="text-gray-400 hover:text-white">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                    </div>
                )}

                {/* Step 1: Select Method */}
                {step === 1 && (
                    <div className="space-y-4">
                        <p className="text-gray-300 text-sm mb-4">
                            Total Amount: <span className="text-yellow-500 font-bold text-lg">PKR {plan?.price}</span>
                        </p>

                        <PaymentOption
                            name="EasyPaisa"
                            icon="📱"
                            color="border-green-500/50 hover:bg-green-500/10"
                            onClick={() => handleMethodSelect('EasyPaisa')}
                        />
                        <PaymentOption
                            name="JazzCash"
                            icon="🔴"
                            color="border-red-500/50 hover:bg-red-500/10"
                            onClick={() => handleMethodSelect('JazzCash')}
                        />
                        <PaymentOption
                            name="Credit / Debit Card"
                            icon="💳"
                            color="border-blue-500/50 hover:bg-blue-500/10"
                            onClick={() => handleMethodSelect('Card')}
                        />
                    </div>
                )}

                {/* Step 2: Enter Details */}
                {step === 2 && (
                    <form onSubmit={handlePaymentSubmit} className="space-y-5">
                        <div className="flex items-center text-sm text-gray-400 mb-4 cursor-pointer hover:text-white" onClick={() => setStep(1)}>
                            ← Back to Methods
                        </div>

                        {selectedMethod === 'Card' ? (
                            <>
                                <InputGroup label="Cardholder Name" placeholder="JOHN DOE" required />
                                <InputGroup label="Card Number" placeholder="0000 0000 0000 0000" required />
                                <div className="grid grid-cols-2 gap-4">
                                    <InputGroup label="Expiry Date" placeholder="MM/YY" required />
                                    <InputGroup label="CVV" placeholder="123" required />
                                </div>
                            </>
                        ) : (
                            <>
                                <InputGroup label={`${selectedMethod} Mobile Number`} placeholder="03XXXXXXXXX" required />
                                <InputGroup label="CNIC (Optional)" placeholder="35202-..." />
                            </>
                        )}

                        <div className="pt-4">
                            <button
                                type="submit"
                                className="w-full py-4 bg-gradient-to-r from-yellow-600 to-yellow-500 text-black font-bold rounded-xl shadow-lg hover:from-yellow-500 hover:to-yellow-400 transition-all transform hover:scale-[1.02]"
                            >
                                PAY PKR {plan?.price}
                            </button>
                        </div>
                    </form>
                )}

                {/* Step 3: Processing */}
                {step === 3 && (
                    <div className="text-center py-12">
                        <div className="inline-block animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-yellow-500 mb-6"></div>
                        <h3 className="text-xl font-bold animate-pulse">Processing Payment...</h3>
                        <p className="text-gray-400 mt-2">Please do not close this window.</p>
                    </div>
                )}

                {/* Step 4: Success */}
                {step === 4 && (
                    <div className="text-center py-8">
                        <div className="inline-flex items-center justify-center w-20 h-20 bg-green-500 rounded-full mb-6 shadow-lg shadow-green-500/30 animate-bounce">
                            <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                            </svg>
                        </div>
                        <h2 className="text-3xl font-extrabold text-white mb-2">Payment Confirmed!</h2>
                        <p className="text-gray-300 mb-6">
                            Transaction ID: <span className="font-mono text-yellow-500">TXN-{Math.floor(Math.random() * 1000000)}</span>
                        </p>
                        <p className="text-sm text-gray-400 mb-8">
                            A confirmation email has been sent to you. Welcome to the Iron Throne family.
                        </p>
                        <button
                            onClick={handleClose}
                            className="px-8 py-3 bg-white/10 hover:bg-white/20 border border-white/20 rounded-full text-white font-bold transition-all"
                        >
                            Close
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}

function PaymentOption({ name, icon, color, onClick }) {
    return (
        <div
            onClick={onClick}
            className={`flex items-center justify-between p-5 rounded-xl border border-white/10 bg-white/5 cursor-pointer transition-all hover:scale-[1.02] ${color}`}
        >
            <div className="flex items-center space-x-4">
                <span className="text-3xl">{icon}</span>
                <span className="font-bold text-lg">{name}</span>
            </div>
            <div className="text-gray-400">→</div>
        </div>
    );
}

function InputGroup({ label, placeholder, required }) {
    return (
        <div>
            <label className="block text-sm font-medium text-gray-400 mb-1">{label}</label>
            <input
                type="text"
                placeholder={placeholder}
                required={required}
                className="w-full bg-black/30 border border-gray-600 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-yellow-500 focus:ring-1 focus:ring-yellow-500 transition-all placeholder-gray-600"
            />
        </div>
    );
}

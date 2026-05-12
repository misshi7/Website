import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export default function Contact() {
    const location = useLocation();
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        email: '',
        type: 'Inquiry',
        message: ''
    });
    const [error, setError] = useState('');
    const [success, setSuccess] = useState(false);

    useEffect(() => {
        if (location.state?.trainerName) {
            setFormData(prev => ({
                ...prev,
                type: 'Booking',
                message: `I would like to book a session with ${location.state.trainerName}.`
            }));
        }
    }, [location.state]);

    const validatePhone = (phone) => {
        // Simple regex for Pakistani phone numbers (e.g., 03001234567 or +92300...)
        const phoneRegex = /^((\+92)|(0092))-{0,1}\d{3}-{0,1}\d{7}$|^\d{11}$|^\d{4}-\d{7}$/;
        return phoneRegex.test(phone);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!validatePhone(formData.phone)) {
            setError('Please enter a valid Pakistani phone number (e.g., 03001234567).');
            return;
        }

        setError('');
        // Simulate API call
        console.log('Form Submitted:', formData);
        setSuccess(true);
        setFormData({ name: '', phone: '', email: '', type: 'Inquiry', message: '' });

        setTimeout(() => setSuccess(false), 5000);
    };

    return (
        <div className="min-h-screen bg-gray-900 py-12 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
            <div className="max-w-md w-full space-y-8 bg-zinc-900 p-10 rounded-2xl shadow-2xl border border-gray-800">
                <div>
                    <h2 className="mt-6 text-center text-3xl font-extrabold text-white">
                        GET IN <span className="text-yellow-500">TOUCH</span>
                    </h2>
                    <p className="mt-2 text-center text-sm text-gray-400">
                        Start your journey or share your feedback.
                    </p>
                </div>

                {success && (
                    <div className="bg-green-900/50 border border-green-500 text-green-200 px-4 py-3 rounded relative" role="alert">
                        <strong className="font-bold">Message Sent!</strong>
                        <span className="block sm:inline"> We will contact you shortly.</span>
                    </div>
                )}

                <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
                    <div className="rounded-md shadow-sm -space-y-px">
                        <div className="space-y-4">
                            <div>
                                <label className="sr-only">Full Name</label>
                                <input
                                    name="name"
                                    type="text"
                                    required
                                    className="appearance-none rounded-none relative block w-full px-3 py-3 border border-gray-700 placeholder-gray-500 text-white bg-gray-800 rounded-t-md focus:outline-none focus:ring-yellow-500 focus:border-yellow-500 focus:z-10 sm:text-sm"
                                    placeholder="Full Name"
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                />
                            </div>
                            <div>
                                <label className="sr-only">PhoneNumber</label>
                                <input
                                    name="phone"
                                    type="text"
                                    required
                                    className="appearance-none rounded-none relative block w-full px-3 py-3 border border-gray-700 placeholder-gray-500 text-white bg-gray-800 focus:outline-none focus:ring-yellow-500 focus:border-yellow-500 focus:z-10 sm:text-sm"
                                    placeholder="Phone Number (0300...)"
                                    value={formData.phone}
                                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                />
                                {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
                            </div>
                            <div>
                                <label className="sr-only">Email address</label>
                                <input
                                    name="email"
                                    type="email"
                                    required
                                    className="appearance-none rounded-none relative block w-full px-3 py-3 border border-gray-700 placeholder-gray-500 text-white bg-gray-800 focus:outline-none focus:ring-yellow-500 focus:border-yellow-500 focus:z-10 sm:text-sm"
                                    placeholder="Email address"
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-400 mb-1">Message Type</label>
                                <select
                                    name="type"
                                    className="block w-full px-3 py-3 border border-gray-700 text-white bg-gray-800 rounded-md focus:outline-none focus:ring-yellow-500 focus:border-yellow-500 sm:text-sm"
                                    value={formData.type}
                                    onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                                >
                                    <option>Inquiry</option>
                                    <option>Membership</option>
                                    <option>Booking</option>
                                    <option>Complaint</option>
                                    <option>Review</option>
                                </select>
                            </div>
                            <div>
                                <label className="sr-only">Message</label>
                                <textarea
                                    name="message"
                                    required
                                    rows="4"
                                    className="appearance-none rounded-none relative block w-full px-3 py-3 border border-gray-700 placeholder-gray-500 text-white bg-gray-800 rounded-b-md focus:outline-none focus:ring-yellow-500 focus:border-yellow-500 focus:z-10 sm:text-sm"
                                    placeholder="Your message..."
                                    value={formData.message}
                                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                />
                            </div>
                        </div>
                    </div>

                    <div>
                        <button
                            type="submit"
                            className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-md text-black bg-yellow-500 hover:bg-yellow-400 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-yellow-500 transition-colors"
                        >
                            SEND MESSAGE
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

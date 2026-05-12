import { useState } from 'react';
import { trainers } from '../data/trainersData';
import { Link } from 'react-router-dom';

export default function Trainers() {
    const [filter, setFilter] = useState('All');

    const filteredTrainers = filter === 'All'
        ? trainers
        : trainers.filter(t => t.availability.includes(filter));

    return (
        <div className="min-h-screen bg-gray-900 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-bold text-white mb-4">MEET OUR <span className="text-yellow-500">ELITE COACHES</span></h1>
                    <p className="text-gray-400 max-w-2xl mx-auto">Expert guidance to help you smash your goals. Filter by schedule to find your perfect match.</p>
                </div>

                {/* Filter Dropdown */}
                <div className="flex justify-center mb-10">
                    <div className="bg-zinc-800 p-2 rounded-lg inline-flex items-center space-x-2">
                        <span className="text-gray-400 font-medium px-2">Filter by Availability:</span>
                        <select
                            value={filter}
                            onChange={(e) => setFilter(e.target.value)}
                            className="bg-gray-700 text-white border-none rounded py-1 px-3 focus:ring-1 focus:ring-yellow-500"
                        >
                            <option value="All">All Times</option>
                            <option value="Morning">Morning</option>
                            <option value="Afternoon">Afternoon</option>
                            <option value="Evening">Evening</option>
                        </select>
                    </div>
                </div>

                {/* Trainers Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {filteredTrainers.map((trainer) => (
                        <div key={trainer.id} className="bg-zinc-900 rounded-xl overflow-hidden border border-gray-800 hover:border-yellow-600 transition-all group">
                            <div className="h-64 overflow-hidden relative">
                                <img
                                    src={trainer.image}
                                    alt={trainer.name}
                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                />
                                <div className="absolute top-2 right-2 bg-yellow-500 text-black text-xs font-bold px-2 py-1 rounded">
                                    ★ {trainer.rating}
                                </div>
                            </div>

                            <div className="p-6">
                                <h3 className="text-xl font-bold text-white mb-1">{trainer.name}</h3>
                                <p className="text-yellow-500 text-sm font-medium mb-4">{trainer.specialty}</p>

                                <div className="space-y-2 text-sm text-gray-400 mb-6">
                                    <div className="flex justify-between">
                                        <span>Experience:</span>
                                        <span className="text-white">{trainer.experience}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span>Availability:</span>
                                        <span className="text-white">{trainer.availability.join(', ')}</span>
                                    </div>
                                </div>

                                <Link
                                    to="/contact"
                                    state={{ trainerName: trainer.name }}
                                    className="block w-full text-center bg-gray-800 hover:bg-yellow-600 hover:text-black text-white font-bold py-3 rounded transition-colors"
                                >
                                    BOOK SESSION
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>

                {filteredTrainers.length === 0 && (
                    <div className="text-center text-gray-500 py-12">
                        No trainers available for this time slot.
                    </div>
                )}
            </div>
        </div>
    );
}

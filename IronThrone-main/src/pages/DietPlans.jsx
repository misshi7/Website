import { useState } from 'react';

export default function DietPlans() {
    const [formData, setFormData] = useState({
        age: '',
        gender: 'male',
        weight: '', // in kg
        height: '', // in cm
        activity: '1.2',
        goal: 'maintain',
    });

    const [result, setResult] = useState(null);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const calculateCalories = (e) => {
        e.preventDefault();
        const { age, gender, weight, height, activity, goal } = formData;

        if (!age || !weight || !height) return;

        // Mifflin-St Jeor Equation
        let bmr;
        if (gender === 'male') {
            bmr = 10 * weight + 6.25 * height - 5 * age + 5;
        } else {
            bmr = 10 * weight + 6.25 * height - 5 * age - 161;
        }

        const tdee = bmr * parseFloat(activity);

        let targetCalories = tdee;
        if (goal === 'cut') targetCalories -= 500;
        if (goal === 'bulk') targetCalories += 500;

        // Macronutrient Split (40/30/30 standard)
        const protein = Math.round((targetCalories * 0.3) / 4);
        const fats = Math.round((targetCalories * 0.3) / 9);
        const carbs = Math.round((targetCalories * 0.4) / 4);

        setResult({
            calories: Math.round(targetCalories),
            protein,
            fats,
            carbs,
            bmr: Math.round(bmr),
            tdee: Math.round(tdee)
        });
    };

    return (
        <div className="min-h-screen bg-gray-900 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto">
                <div className="text-center mb-10">
                    <h1 className="text-4xl font-bold text-white mb-2">SMART DIET <span className="text-yellow-500">CALCULATOR</span></h1>
                    <p className="text-gray-400">Scientifically calculate your calorie needs based on your body and goals.</p>
                </div>

                <div className="bg-zinc-800 rounded-2xl shadow-xl overflow-hidden border border-gray-700">
                    <div className="p-8">
                        <form onSubmit={calculateCalories} className="space-y-6">

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {/* Age & Gender */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-300 mb-2">Age (Years)</label>
                                    <input
                                        type="number"
                                        name="age"
                                        value={formData.age}
                                        onChange={handleChange}
                                        className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-yellow-500 transition-colors"
                                        placeholder="25"
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-300 mb-2">Gender</label>
                                    <select
                                        name="gender"
                                        value={formData.gender}
                                        onChange={handleChange}
                                        className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-yellow-500 transition-colors"
                                    >
                                        <option value="male">Male</option>
                                        <option value="female">Female</option>
                                    </select>
                                </div>

                                {/* Weight & Height */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-300 mb-2">Weight (kg)</label>
                                    <input
                                        type="number"
                                        name="weight"
                                        value={formData.weight}
                                        onChange={handleChange}
                                        className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-yellow-500 transition-colors"
                                        placeholder="75"
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-300 mb-2">Height (cm)</label>
                                    <input
                                        type="number"
                                        name="height"
                                        value={formData.height}
                                        onChange={handleChange}
                                        className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-yellow-500 transition-colors"
                                        placeholder="180"
                                        required
                                    />
                                </div>

                                {/* Activity Level */}
                                <div className="md:col-span-2">
                                    <label className="block text-sm font-medium text-gray-300 mb-2">Activity Level</label>
                                    <select
                                        name="activity"
                                        value={formData.activity}
                                        onChange={handleChange}
                                        className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-yellow-500 transition-colors"
                                    >
                                        <option value="1.2">Sedentary (Office job, little exercise)</option>
                                        <option value="1.375">Lightly Active (1-3 days/week)</option>
                                        <option value="1.55">Moderately Active (3-5 days/week)</option>
                                        <option value="1.725">Very Active (6-7 days/week)</option>
                                        <option value="1.9">Super Active (Physical job + training)</option>
                                    </select>
                                </div>

                                {/* Goal */}
                                <div className="md:col-span-2">
                                    <label className="block text-sm font-medium text-gray-300 mb-2">Your Goal</label>
                                    <div className="grid grid-cols-3 gap-4">
                                        {['cut', 'maintain', 'bulk'].map((g) => (
                                            <button
                                                key={g}
                                                type="button"
                                                onClick={() => setFormData({ ...formData, goal: g })}
                                                className={`py-3 px-4 rounded-lg font-bold capitalize transition-all ${formData.goal === g
                                                        ? 'bg-yellow-500 text-black shadow-lg shadow-yellow-500/20'
                                                        : 'bg-gray-700 text-gray-400 hover:bg-gray-600'
                                                    }`}
                                            >
                                                {g}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            <button
                                type="submit"
                                className="w-full bg-gradient-to-r from-yellow-600 to-yellow-500 text-black font-bold py-4 rounded-lg shadow-lg hover:from-yellow-500 hover:to-yellow-400 transition-all transform hover:scale-[1.02] mt-6"
                            >
                                CALCULATE PLAN
                            </button>
                        </form>

                        {/* Results Section */}
                        {result && (
                            <div className="mt-8 pt-8 border-t border-gray-700 animate-fade-in">
                                <div className="text-center mb-6">
                                    <p className="text-gray-400 text-sm">Target Daily Calories</p>
                                    <div className="text-5xl font-extrabold text-white mt-2">
                                        {result.calories} <span className="text-xl font-normal text-yellow-500">kcal</span>
                                    </div>
                                </div>

                                <div className="grid grid-cols-3 gap-4 text-center">
                                    <div className="bg-gray-700/50 p-4 rounded-lg">
                                        <div className="text-yellow-500 font-bold text-xl">{result.protein}g</div>
                                        <div className="text-xs text-gray-400 uppercase tracking-widest mt-1">Protein</div>
                                    </div>
                                    <div className="bg-gray-700/50 p-4 rounded-lg">
                                        <div className="text-blue-400 font-bold text-xl">{result.carbs}g</div>
                                        <div className="text-xs text-gray-400 uppercase tracking-widest mt-1">Carbs</div>
                                    </div>
                                    <div className="bg-gray-700/50 p-4 rounded-lg">
                                        <div className="text-red-400 font-bold text-xl">{result.fats}g</div>
                                        <div className="text-xs text-gray-400 uppercase tracking-widest mt-1">Fats</div>
                                    </div>
                                </div>

                                <div className="mt-6 text-center text-xs text-gray-500">
                                    <p>Basal Metabolic Rate: {result.bmr} kcal • TDEE: {result.tdee} kcal</p>
                                    <p className="mt-2 text-yellow-500/80 italic">Disclaimer: Consult a nutritionist for medical advice.</p>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}

import { useState } from 'react';
import { generateId } from '../utils/calculations';

/**
 * Assignment input form component.
 * Collects: Subject Name, Assignment Title, Deadline, Estimated Hours, Difficulty (1-5).
 */
export default function AssignmentForm({ onAdd }) {
    const [form, setForm] = useState({
        subject: '',
        title: '',
        deadline: '',
        estimatedHours: '',
        difficulty: 3,
    });
    const [isAdding, setIsAdding] = useState(false);

    // Get today's date as minimum deadline
    const today = new Date();
    const minDate = today.toISOString().split('T')[0];

    // Difficulty labels for UI
    const difficultyLabels = ['', 'Easy', 'Moderate', 'Medium', 'Hard', 'Extreme'];
    const difficultyColors = ['', '#22c55e', '#84cc16', '#eab308', '#f97316', '#ef4444']; // Kept for reference, but UI overrides

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        // Validate all fields
        if (!form.subject.trim() || !form.title.trim() || !form.deadline || !form.estimatedHours) {
            return;
        }

        setIsAdding(true);

        const assignment = {
            id: generateId(),
            subject: form.subject.trim(),
            title: form.title.trim(),
            deadline: form.deadline,
            estimatedHours: parseFloat(form.estimatedHours),
            difficulty: parseInt(form.difficulty),
            createdAt: new Date().toISOString(),
        };

        // Brief animation delay
        setTimeout(() => {
            onAdd(assignment);
            setForm({ subject: '', title: '', deadline: '', estimatedHours: '', difficulty: 3 });
            setIsAdding(false);
        }, 200);
    };

    return (
        <div className="glass-card p-6 md:p-8 animate-fade-in-up" id="assignment-form">
            {/* Section header */}
            <div className="flex items-center gap-3 mb-6">
                <div className="flex items-center justify-center w-9 h-9 border-2 border-black bg-[#FFD026] text-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                    </svg>
                </div>
                <h2 className="text-xl font-black uppercase tracking-wider text-black">add mission</h2>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
                {/* Inputs Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <label htmlFor="subject" className="block text-xs font-bold uppercase tracking-widest text-black">
                            Subject
                        </label>
                        <input
                            type="text"
                            id="subject"
                            name="subject"
                            value={form.subject}
                            onChange={handleChange}
                            placeholder="e.g. DATA STRUCTURES"
                            className="w-full font-bold uppercase placeholder:normal-case placeholder:font-medium"
                            required
                        />
                    </div>
                    <div className="space-y-2">
                        <label htmlFor="title" className="block text-xs font-bold uppercase tracking-widest text-black">
                            Title
                        </label>
                        <input
                            type="text"
                            id="title"
                            name="title"
                            value={form.title}
                            onChange={handleChange}
                            placeholder="e.g. BINARY TREES"
                            className="w-full font-bold uppercase placeholder:normal-case placeholder:font-medium"
                            required
                        />
                    </div>

                    <div className="space-y-2">
                        <label htmlFor="deadline" className="block text-xs font-bold uppercase tracking-widest text-black">
                            Deadline
                        </label>
                        <input
                            type="date"
                            id="deadline"
                            name="deadline"
                            value={form.deadline}
                            onChange={handleChange}
                            min={minDate}
                            className="w-full font-bold"
                            required
                        />
                    </div>
                    <div className="space-y-2">
                        <label htmlFor="estimatedHours" className="block text-xs font-bold uppercase tracking-widest text-black">
                            Est. Hours
                        </label>
                        <input
                            type="number"
                            id="estimatedHours"
                            name="estimatedHours"
                            value={form.estimatedHours}
                            onChange={handleChange}
                            placeholder="e.g. 4"
                            min="0.5"
                            step="0.5"
                            className="w-full font-bold"
                            required
                        />
                    </div>
                </div>

                {/* Difficulty Slider */}
                <div className="space-y-3 pt-2">
                    <div className="flex justify-between items-center">
                        <label htmlFor="difficulty" className="text-xs font-bold uppercase tracking-widest text-black">
                            Difficulty Level
                        </label>
                        <span className="font-black text-lg border-2 border-black bg-white px-2 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                            {form.difficulty}/5
                        </span>
                    </div>

                    <input
                        type="range"
                        id="difficulty"
                        name="difficulty"
                        value={form.difficulty}
                        onChange={handleChange}
                        min="1"
                        max="5"
                        step="1"
                        className="w-full"
                    />

                    <div className="flex justify-between text-[10px] font-bold uppercase text-gray-500 tracking-widest">
                        <span>Easy</span>
                        <span>Extreme</span>
                    </div>
                </div>

                {/* Submit Button - Full Width & Aligned */}
                <button
                    type="submit"
                    id="add-assignment-btn"
                    disabled={isAdding}
                    className="w-full py-4 mt-2 bg-black text-[#FFD026] text-xl font-black uppercase tracking-widest border-2 border-black hover:bg-[#FFD026] hover:text-black transition-all shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[4px] hover:translate-y-[4px] disabled:opacity-50 disabled:cursor-not-allowed flex justify-center items-center gap-2 group"
                >
                    {isAdding ? (
                        <span>PROCESSING...</span>
                    ) : (
                        <>
                            <span>INITIATE MISSION</span>
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                            </svg>
                        </>
                    )}
                </button>
            </form>
        </div>
    );
}

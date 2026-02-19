import { useState } from 'react';

const TaskForm = ({ onAdd }) => {
    const [title, setTitle] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!title.trim()) return;
        onAdd({ title }); // We will connect this to the API later
        setTitle('');
    };

    return (
        <form onSubmit={handleSubmit} className="mb-8 flex gap-4">
            <input
                type="text"
                placeholder="E.g., Prepare presentation slides..."
                className="flex-1 rounded-lg border border-gray-700 bg-gray-800 p-3 text-white focus:border-blue-500 focus:outline-none"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
            />
            <button
                type="submit"
                className="rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
            >
                Add Task
            </button>
        </form>
    );
};

export default TaskForm;
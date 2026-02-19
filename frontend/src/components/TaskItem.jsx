const TaskItem = ({ task }) => {
    return (
        <div className="rounded-lg border border-gray-700 bg-gray-800 p-5 shadow-sm transition hover:shadow-md">
            <div className="flex items-center justify-between mb-3">
                <h3 className="text-xl font-medium text-white">{task.title}</h3>
                <span className={`px-3 py-1 text-xs font-semibold rounded-full ${task.priority === 'high' ? 'bg-red-500/20 text-red-400' :
                        task.priority === 'medium' ? 'bg-yellow-500/20 text-yellow-400' :
                            'bg-green-500/20 text-green-400'
                    }`}>
                    {task.priority}
                </span>
            </div>

            {/* AI Subtasks placeholder */}
            {task.aiSubtasks && task.aiSubtasks.length > 0 && (
                <ul className="mt-4 space-y-2">
                    {task.aiSubtasks.map((sub, index) => (
                        <li key={index} className="flex items-center text-sm text-gray-400">
                            <span className="mr-2 h-1.5 w-1.5 rounded-full bg-blue-500"></span>
                            {sub}
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
};

export default TaskItem;
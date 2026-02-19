import { useState, useEffect } from 'react';
import axios from 'axios';
import TaskForm from './components/TaskForm';
import TaskItem from './components/TaskItem';

function App() {
  const [tasks, setTasks] = useState([]);

  // Fetch tasks from the backend when the app loads
  useEffect(() => {
    const fetchTasks = async () => {
      try {
        // Changed localhost to 127.0.0.1 here
        const response = await axios.get('http://127.0.0.1:5000/api/tasks');
        setTasks(response.data);
      } catch (error) {
        console.error('Error fetching tasks:', error);
      }
    };
    fetchTasks();
  }, []);

  // Send a new task to the backend
  const handleAddTask = async (newTask) => {
    try {
      // Changed localhost to 127.0.0.1 here
      const response = await axios.post('http://127.0.0.1:5000/api/tasks', newTask);
      // Add the new task to the top of our local list
      setTasks([response.data, ...tasks]);
    } catch (error) {
      console.error('Error adding task:', error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 px-4 py-12 font-sans">
      <div className="mx-auto max-w-3xl">

        {/* Header */}
        <div className="mb-10 text-center">
          <h1 className="text-4xl font-extrabold text-white tracking-tight">
            AI Task Agent
          </h1>
          <p className="mt-2 text-gray-400">Automate your workflow with AI</p>
        </div>

        {/* Input Form */}
        <TaskForm onAdd={handleAddTask} />

        {/* Task List */}
        <div className="flex flex-col gap-4">
          {tasks.length === 0 ? (
            <p className="text-center text-gray-500">No tasks yet. Add one above!</p>
          ) : (
            tasks.map((task) => (
              <TaskItem key={task._id} task={task} />
            ))
          )}
        </div>

      </div>
    </div>
  );
}

export default App;
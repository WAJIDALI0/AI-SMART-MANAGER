import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import { GoogleGenerativeAI } from '@google/generative-ai';

// 1. Load Environment Variables
dotenv.config();

// 2. Connect to Database
const connectDB = async () => {
    try {
        const conn = await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/ai-task-agent');
        console.log(`MongoDB Connected: ${conn.connection.host}`);
    } catch (error) {
        console.error(`Database Error: ${error.message}`);
    }
};
connectDB();

// 3. Define the Schema and Model
const taskSchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: { type: String },
    status: { type: String, default: 'pending', enum: ['pending', 'completed'] },
    priority: { type: String, default: 'medium', enum: ['low', 'medium', 'high'] },
    aiSubtasks: [{ type: String }]
}, { timestamps: true });

const Task = mongoose.model('Task', taskSchema);

// 4. Initialize Express & AI Agent
const app = express();
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// --- CYBERSECURITY MIDDLEWARE ---

// Helmet secures HTTP headers
app.use(helmet());

// Rate Limiting: Max 50 requests per 15 minutes to protect the AI
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 50,
    message: "Too many requests from this IP, please try again later."
});
app.use('/api', limiter); // Apply rate limiter to all /api routes

// --------------------------------

// 5. Apply Middleware (CORS)
app.use(cors({ origin: 'http://localhost:5173', credentials: true }));
app.use(express.json());

// 6. Define the Routes
app.get('/api/tasks', async (req, res) => {
    try {
        const tasks = await Task.find().sort({ createdAt: -1 });
        res.status(200).json(tasks);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// The supercharged AI POST route
app.post('/api/tasks', async (req, res) => {
    try {
        let taskData = req.body;

        try {
            // Give the AI its instructions
            const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
            const prompt = `
                You are an expert productivity agent. The user wants to do this task: "${taskData.title}".
                Analyze it and return ONLY a valid JSON object with exactly two keys:
                1. "priority": a string that is either "low", "medium", or "high".
                2. "aiSubtasks": an array of 3 short, actionable string steps to complete the task.
                Do not include markdown blocks or any other text. Just the JSON.
            `;

            // Ask the AI and wait for the response
            const result = await model.generateContent(prompt);
            const responseText = result.response.text().trim();

            // Clean up the response just in case it added markdown tags
            const cleanJson = responseText.replace(/```json/g, '').replace(/```/g, '');
            const aiData = JSON.parse(cleanJson);

            // Merge the AI's brainpower with the user's task
            taskData.priority = aiData.priority || 'medium';
            taskData.aiSubtasks = aiData.aiSubtasks || [];

            console.log("AI successfully processed task:", taskData.title);

        } catch (aiError) {
            console.error("AI Agent encountered an error, saving default task:", aiError.message);
        }

        // Save the supercharged task to MongoDB
        const newTask = new Task(taskData);
        await newTask.save();
        res.status(201).json(newTask);

    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

app.get('/', (req, res) => {
    res.send('AI Task Agent API is running securely!');
});

// 7. Start the Server (This must always be last!)
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server is running securely on port ${PORT}`);
});
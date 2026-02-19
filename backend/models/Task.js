import mongoose from 'mongoose';

const taskSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    description: {
        type: String
    },
    status: {
        type: String,
        default: 'pending',
        enum: ['pending', 'completed']
    },
    priority: {
        type: String,
        default: 'medium',
        enum: ['low', 'medium', 'high']
    },
    aiSubtasks: [{
        type: String
    }] // We will populate this array later with the AI
}, { timestamps: true });

export default mongoose.model('Task', taskSchema);
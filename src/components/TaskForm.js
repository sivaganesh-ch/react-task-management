import React, { useState } from 'react';
import { v4 as uuidv4 } from 'uuid';

const TaskForm = ({ onTaskCreate, users }) => {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [assigneeId, setAssigneeId] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!title) return;

        const newTask = {
            id: uuidv4(),
            title,
            description,
            assigneeId: assigneeId || null, // Can be unassigned
            status: 'Pending',
            createdAt: new Date().toISOString()
        };

        onTaskCreate(newTask);
        setTitle('');
        setDescription('');
        setAssigneeId('');
    };

    return (
        <div className="task-form-card">
            <h3>Create New Task</h3>
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label>Title</label>
                    <input
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="What needs to be done?"
                        required
                    />
                </div>

                <div className="form-group">
                    <label>Description</label>
                    <textarea
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        placeholder="Add details..."
                        rows="3"
                    />
                </div>

                <div className="form-group">
                    <label>Assignee (Optional)</label>
                    <select
                        value={assigneeId}
                        onChange={(e) => setAssigneeId(e.target.value)}
                    >
                        <option value="">-- Unassigned --</option>
                        {users.map(u => (
                            <option key={u.id} value={u.id}>{u.name} ({u.username})</option>
                        ))}
                    </select>
                </div>

                <button type="submit" className="btn-secondary">Create Task</button>
            </form>
        </div>
    );
};

export default TaskForm;

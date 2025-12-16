import React, { useState, useEffect } from 'react';
import { getTasks, saveTasks } from '../utils/storage';
import { useAuth } from '../contexts/AuthContext';
import { useNotification } from '../contexts/NotificationContext';

const UserDashboard = () => {
    const [myTasks, setMyTasks] = useState([]);
    const { user, logout } = useAuth();
    const { notify } = useNotification();

    useEffect(() => {
        if (user) {
            const allTasks = getTasks();
            const filtered = allTasks.filter(t => t.assigneeId === user.id);
            setMyTasks(filtered);
        }
    }, [user]);

    const updateStatus = (taskId) => {
        const allTasks = getTasks();

        // changing status to completed
        const updatedTasks = allTasks.map(t => {
            if (t.id === taskId) {
                return { ...t, status: 'Completed' };
            }
            return t;
        });

        saveTasks(updatedTasks);

        // need to update local state so UI refreshes
        const filtered = updatedTasks.filter(t => t.assigneeId === user.id);
        setMyTasks(filtered);
        notify("Task marked completed!", "success");
    };

    return (
        <div className="dashboard-container">
            <header className="dashboard-header">
                <h1>My Tasks</h1>
                <div className="user-info">
                    <span>Hello, {user?.name}</span>
                    <button onClick={logout} className="btn-logout">Logout</button>
                </div>
            </header>

            <main className="dashboard-content single-col">
                <div className="task-list-container">
                    {myTasks.length === 0 ? (
                        <div className="empty-state">
                            <h3>No tasks assigned to you!</h3>
                            <p>Relax or ask your admin for work.</p>
                        </div>
                    ) : (
                        <div className="task-grid">
                            {myTasks.map(task => (
                                <div key={task.id} className={`task-card ${task.status === 'Completed' ? 'completed' : ''}`}>
                                    <div className="task-header">
                                        <h4>{task.title}</h4>
                                        <span className={`status-badge status-${task.status.toLowerCase()}`}>
                                            {task.status}
                                        </span>
                                    </div>
                                    <p>{task.description}</p>

                                    {task.status !== 'Completed' && (
                                        <button
                                            onClick={() => updateStatus(task.id)}
                                            className="btn-complete"
                                        >
                                            Mark as Completed
                                        </button>
                                    )}
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
};

export default UserDashboard;

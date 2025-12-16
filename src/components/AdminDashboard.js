import React, { useState, useEffect } from 'react';
import { getUsers, getTasks, saveTasks } from '../utils/storage';
import { useAuth } from '../contexts/AuthContext';
import { useNotification } from '../contexts/NotificationContext';
import TaskForm from './TaskForm';
import DraggableTask from './DraggableTask';
import UserDropZone from './UserDropZone';

const AdminDashboard = () => {
    const [tasks, setTasks] = useState([]);
    const [users, setUsers] = useState([]);
    const { logout, user } = useAuth(); // current admin user
    const { notify } = useNotification();

    useEffect(() => {
        // Load data
        const loadedUsers = getUsers().filter(u => u.role !== 'admin'); // Don't assign to admins
        const loadedTasks = getTasks();
        setUsers(loadedUsers);
        setTasks(loadedTasks);
    }, []);

    const addTask = (newTask) => {
        // adding new task to the list
        const updatedTasks = [...tasks, newTask];
        setTasks(updatedTasks);
        saveTasks(updatedTasks);
        notify('New task created!', 'success');
        // console.log("Task added", newTask);
    };

    const onDrop = (taskId, userId) => {
        // loop through tasks to find the one dragged
        const updatedTasks = tasks.map(t => {
            if (t.id === taskId) {
                // assign new user
                return { ...t, assigneeId: userId };
            }
            return t;
        });
        setTasks(updatedTasks);
        saveTasks(updatedTasks);

        const assignedUser = users.find(u => u.id === userId);
        notify(`Assigned to ${assignedUser ? assignedUser.name : 'Unknown User'}`, 'success');
    };

    const getAssigneeName = (id) => {
        const found = users.find(user => user.id === id);
        if (found) return found.name;
        // return "Unassigned";
        return null;
    };

    return (
        <div className="dashboard-container">
            <header className="dashboard-header">
                <h1>Admin Dashboard</h1>
                <div className="user-info">
                    <span>Hello, {user?.name}</span>
                    <button onClick={logout} className="btn-logout">Logout</button>
                </div>
            </header>

            <main className="dashboard-content">
                <section className="left-panel">
                    {/* Form to add new tasks */}
                    <TaskForm onTaskCreate={addTask} users={users} />

                    <div className="task-list-container">
                        <h3>All Tasks (Drag to Assign)</h3>
                        <div className="task-list scrollable">
                            {tasks.length === 0 ? (
                                <p className="empty-state">No tasks created yet.</p>
                            ) : (
                                tasks.map(task => (
                                    <DraggableTask
                                        key={task.id}
                                        task={task}
                                        assigneeName={getAssigneeName(task.assigneeId)}
                                    />
                                ))
                            )}
                        </div>
                    </div>
                </section>

                <section className="right-panel">
                    <h3>Users (Drop Targets)</h3>
                    {/* List of users to drop onto */}
                    <div className="user-grid">
                        {users.map(u => (
                            <UserDropZone
                                key={u.id}
                                user={u}
                                onDropTask={onDrop}
                                tasks={tasks}
                            />
                        ))}
                    </div>
                </section>
            </main>
        </div>
    );
};

export default AdminDashboard;

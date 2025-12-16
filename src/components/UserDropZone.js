import React from 'react';
import { useDrop } from 'react-dnd';

const UserDropZone = ({ user, onDropTask, tasks }) => {
    const [{ isOver }, drop] = useDrop(() => ({
        accept: 'TASK',
        drop: (item) => onDropTask(item.id, user.id),
        collect: (monitor) => ({
            isOver: !!monitor.isOver(),
        }),
    }), [onDropTask, user.id]);

    // Filter tasks assigned to this user for display preview
    const userTasks = tasks.filter(t => t.assigneeId === user.id);

    return (
        <div
            ref={drop}
            className={`user-drop-zone ${isOver ? 'highlight' : ''}`}
        >
            <div className="user-header">
                <div className="user-avatar">{user.name.charAt(0)}</div>
                <div>
                    <h4>{user.name}</h4>
                    <small>{user.username}</small>
                </div>
                <span className="task-count">{userTasks.length} Tasks</span>
            </div>
        </div>
    );
};

export default UserDropZone;

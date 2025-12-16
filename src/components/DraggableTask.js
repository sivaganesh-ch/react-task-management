import React from 'react';
import { useDrag } from 'react-dnd';

const DraggableTask = ({ task, assigneeName }) => {
    const [{ isDragging }, drag] = useDrag(() => ({
        type: 'TASK',
        item: { id: task.id },
        collect: (monitor) => ({
            isDragging: !!monitor.isDragging(),
        }),
    }), [task.id]);

    return (
        <div
            ref={drag}
            className={`task-card ${isDragging ? 'dragging' : ''}`}
            style={{ opacity: isDragging ? 0.5 : 1 }}
        >
            <div className="task-header">
                <h4>{task.title}</h4>
                <span className={`status-badge status-${task.status.toLowerCase()}`}>
                    {task.status}
                </span>
            </div>
            <p>{task.description}</p>
            <div className="task-footer">
                <small>Assigned to: <strong>{assigneeName || 'Unassigned'}</strong></small>
            </div>
        </div>
    );
};

export default DraggableTask;

import React from 'react';

const TaskItem = ({ task, onToggle, onEdit, onDelete }) => {
    const isCompleted = task.status === 'COMPLETED';

    const priorityConfig = {
        HIGH: { label: 'High', className: 'priority-high' },
        MEDIUM: { label: 'Medium', className: 'priority-medium' },
        LOW: { label: 'Low', className: 'priority-low' }
    };

    const priorityInfo = priorityConfig[task.priority] || priorityConfig.MEDIUM;

    const formatDate = (dateStr) => {
        if (!dateStr) return null;
        const date = new Date(dateStr);
        return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    };

    const isOverdue = () => {
        if (!task.dueDate || isCompleted) return false;
        return new Date(task.dueDate) < new Date(new Date().toDateString());
    };

    return (
        <div className={`task-card ${isCompleted ? 'task-completed' : ''} ${isOverdue() ? 'task-overdue' : ''}`}>
            <div className={`task-priority-bar ${priorityInfo.className}`} />

            <div className="task-main" onClick={onToggle}>
                <div className={`task-checkbox ${isCompleted ? 'checked' : ''}`}>
                    {isCompleted && (
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                            <polyline points="20 6 9 17 4 12" />
                        </svg>
                    )}
                </div>

                <div className="task-content">
                    <h3 className={`task-title ${isCompleted ? 'completed-text' : ''}`}>
                        {task.title}
                    </h3>
                    {task.description && (
                        <p className={`task-description ${isCompleted ? 'completed-text' : ''}`}>
                            {task.description}
                        </p>
                    )}
                    <div className="task-meta">
                        <span className={`priority-badge ${priorityInfo.className}`}>
                            {priorityInfo.label}
                        </span>
                        {task.dueDate && (
                            <span className={`due-date ${isOverdue() ? 'overdue' : ''}`}>
                                📅 {formatDate(task.dueDate)}
                            </span>
                        )}
                    </div>
                </div>
            </div>

            <div className="task-actions">
                <button
                    className="btn-icon btn-edit"
                    onClick={(e) => { e.stopPropagation(); onEdit(); }}
                    title="Edit task"
                >
                    ✏️
                </button>
                <button
                    className="btn-icon btn-delete"
                    onClick={(e) => { e.stopPropagation(); onDelete(); }}
                    title="Delete task"
                >
                    🗑️
                </button>
            </div>
        </div>
    );
};

export default TaskItem;

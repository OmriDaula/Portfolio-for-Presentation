import React, { useState, useEffect } from 'react';

const TaskForm = ({ onSubmit, editingTask, onCancelEdit }) => {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [priority, setPriority] = useState('MEDIUM');
    const [dueDate, setDueDate] = useState('');

    useEffect(() => {
        if (editingTask) {
            setTitle(editingTask.title);
            setDescription(editingTask.description || '');
            setPriority(editingTask.priority || 'MEDIUM');
            setDueDate(editingTask.dueDate || '');
        } else {
            resetForm();
        }
    }, [editingTask]);

    const resetForm = () => {
        setTitle('');
        setDescription('');
        setPriority('MEDIUM');
        setDueDate('');
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!title.trim()) return;

        onSubmit({
            title: title.trim(),
            description: description.trim(),
            priority,
            dueDate: dueDate || null
        });

        if (!editingTask) resetForm();
    };

    const handleCancel = () => {
        resetForm();
        onCancelEdit();
    };

    return (
        <form onSubmit={handleSubmit} className="task-form">
            <div className="form-header">
                <h2>{editingTask ? '✏️ Edit Task' : '➕ New Task'}</h2>
            </div>

            <div className="form-body">
                <input
                    type="text"
                    placeholder="What needs to be done?"
                    className="form-input"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                />

                <input
                    type="text"
                    placeholder="Add details (optional)"
                    className="form-input"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                />

                <div className="form-row">
                    <div className="form-group">
                        <label className="form-label">Priority</label>
                        <select
                            className="form-select"
                            value={priority}
                            onChange={(e) => setPriority(e.target.value)}
                        >
                            <option value="LOW">🟢 Low</option>
                            <option value="MEDIUM">🟡 Medium</option>
                            <option value="HIGH">🔴 High</option>
                        </select>
                    </div>

                    <div className="form-group">
                        <label className="form-label">Due Date</label>
                        <input
                            type="date"
                            className="form-input"
                            value={dueDate}
                            onChange={(e) => setDueDate(e.target.value)}
                        />
                    </div>
                </div>

                <div className="form-actions">
                    <button type="submit" className="btn btn-primary">
                        {editingTask ? 'Save Changes' : '+ Add Task'}
                    </button>
                    {editingTask && (
                        <button type="button" className="btn btn-secondary" onClick={handleCancel}>
                            Cancel
                        </button>
                    )}
                </div>
            </div>
        </form>
    );
};

export default TaskForm;

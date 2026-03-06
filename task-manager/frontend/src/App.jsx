import React, { useState, useEffect } from 'react';
import { fetchTasks, createTask, updateTask, updateTaskStatus, deleteTask } from './api/tasksApi';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import FilterBar from './components/FilterBar';
import './App.css';

const App = () => {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState('');
  const [editingTask, setEditingTask] = useState(null);

  useEffect(() => {
    loadTasks();
  }, []);

  const loadTasks = async () => {
    try {
      const data = await fetchTasks();
      setTasks(data);
    } catch (error) {
      console.error('Error fetching tasks:', error);
    }
  };

  // --- CRUD Handlers ---

  const handleCreateTask = async (taskData) => {
    try {
      const newTask = await createTask(taskData);
      setTasks([newTask, ...tasks]);
    } catch (error) {
      console.error('Error creating task:', error);
    }
  };

  const handleUpdateTask = async (taskData) => {
    try {
      const updated = await updateTask(editingTask.id, taskData);
      setTasks(tasks.map(t => t.id === editingTask.id ? updated : t));
      setEditingTask(null);
    } catch (error) {
      console.error('Error updating task:', error);
    }
  };

  const handleToggleStatus = async (task) => {
    const newStatus = task.status === 'PENDING' ? 'COMPLETED' : 'PENDING';
    try {
      const updatedTask = await updateTaskStatus(task.id, newStatus);
      setTasks(tasks.map(t => t.id === task.id ? updatedTask : t));
    } catch (error) {
      console.error('Error toggling status:', error);
    }
  };

  const handleDeleteTask = async (id) => {
    try {
      await deleteTask(id);
      setTasks(tasks.filter(t => t.id !== id));
    } catch (error) {
      console.error('Error deleting task:', error);
    }
  };

  // --- Filtering Logic ---

  const filteredTasks = tasks.filter(task => {
    if (!filter) return true;
    return task.status === filter;
  });

  const taskCounts = {
    all: tasks.length,
    pending: tasks.filter(t => t.status === 'PENDING').length,
    completed: tasks.filter(t => t.status === 'COMPLETED').length
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <div className="header-content">
          <h1>📋 Task Manager</h1>
          <p className="header-subtitle">Organize your work, get things done</p>
        </div>
      </header>

      <main className="app-main">
        <TaskForm
          onSubmit={editingTask ? handleUpdateTask : handleCreateTask}
          editingTask={editingTask}
          onCancelEdit={() => setEditingTask(null)}
        />

        <FilterBar
          currentFilter={filter}
          onFilterChange={setFilter}
          taskCounts={taskCounts}
        />

        <TaskList
          tasks={filteredTasks}
          onToggle={handleToggleStatus}
          onEdit={(task) => setEditingTask(task)}
          onDelete={handleDeleteTask}
        />
      </main>

      <footer className="app-footer">
        <p>Built with React + Express + SQLite</p>
      </footer>
    </div>
  );
};

export default App;

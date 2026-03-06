import axios from 'axios';

const API = axios.create({ baseURL: 'http://localhost:5001/api/tasks' });

export const fetchTasks = async (status = '') => {
    const url = status ? `/?status=${status}` : '/';
    const { data } = await API.get(url);
    return data;
};

export const createTask = async (taskData) => {
    const { data } = await API.post('/', taskData);
    return data;
};

export const updateTask = async (id, taskData) => {
    const { data } = await API.put(`/${id}`, taskData);
    return data;
};

export const updateTaskStatus = async (id, status) => {
    const { data } = await API.patch(`/${id}/status`, { status });
    return data;
};

export const deleteTask = async (id) => {
    await API.delete(`/${id}`);
};

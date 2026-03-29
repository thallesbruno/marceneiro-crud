import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api'
});

export async function getTasks() {
  const response = await api.get('/tasks');
  return response.data;
}

export async function getTaskById(id) {
  const response = await api.get(`/tasks/${id}`);
  return response.data;
}

export async function createTask(payload) {
  const response = await api.post('/tasks', payload);
  return response.data;
}

export async function updateTask(id, payload) {
  const response = await api.put(`/tasks/${id}`, payload);
  return response.data;
}

export async function updateTaskStatus(id, status) {
  const response = await api.patch(`/tasks/${id}/status`, { status });
  return response.data;
}

export async function deleteTask(id) {
  const response = await api.delete(`/tasks/${id}`);
  return response.data;
}

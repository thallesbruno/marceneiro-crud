import { useEffect, useState } from 'react';
import Header from '../components/Header';
import KanbanBoard from '../components/KanbanBoard';
import { deleteTask, getTasks, updateTaskStatus } from '../api/taskService';

export default function HomePage() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  async function loadTasks() {
    try {
      setLoading(true);
      setError('');
      const data = await getTasks();
      setTasks(data);
    } catch (requestError) {
      setError(requestError?.response?.data?.message || 'Não foi possível carregar as tarefas.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadTasks();
  }, []);

  async function handleMoveTask(taskId, newStatus) {
    const previousTasks = [...tasks];
    setTasks((currentTasks) =>
      currentTasks.map((task) => (task._id === taskId ? { ...task, status: newStatus } : task))
    );

    try {
      await updateTaskStatus(taskId, newStatus);
    } catch (requestError) {
      setTasks(previousTasks);
      setError(requestError?.response?.data?.message || 'Não foi possível atualizar o status da tarefa.');
    }
  }

  async function handleDeleteTask(taskId) {
    const confirmDelete = window.confirm('Deseja realmente excluir esta tarefa?');
    if (!confirmDelete) {
      return;
    }

    try {
      await deleteTask(taskId);
      setTasks((currentTasks) => currentTasks.filter((task) => task._id !== taskId));
    } catch (requestError) {
      setError(requestError?.response?.data?.message || 'Não foi possível excluir a tarefa.');
    }
  }

  return (
    <main className="page-container">
      <Header
        title="Kanban de tarefas do marceneiro"
        subtitle="Visualize, mova e acompanhe o andamento dos serviços diretamente no quadro."
      />

      {error && <p className="feedback feedback-error">{error}</p>}

      {loading ? (
        <p className="feedback">Carregando tarefas...</p>
      ) : (
        <KanbanBoard tasks={tasks} onMoveTask={handleMoveTask} onDeleteTask={handleDeleteTask} />
      )}
    </main>
  );
}

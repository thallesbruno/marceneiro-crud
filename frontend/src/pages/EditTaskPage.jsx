import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import Header from '../components/Header';
import TaskForm from '../components/TaskForm';
import { getTaskById, updateTask } from '../api/taskService';

export default function EditTaskPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [task, setTask] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    async function loadTask() {
      try {
        const data = await getTaskById(id);
        setTask(data);
      } catch (requestError) {
        setError(requestError?.response?.data?.message || 'Não foi possível carregar a tarefa para edição.');
      } finally {
        setLoading(false);
      }
    }

    loadTask();
  }, [id]);

  async function handleSubmit(formData) {
    try {
      setSaving(true);
      setError('');
      await updateTask(id, formData);
      navigate('/');
    } catch (requestError) {
      setError(requestError?.response?.data?.error || requestError?.response?.data?.message || 'Não foi possível atualizar a tarefa.');
    } finally {
      setSaving(false);
    }
  }

  return (
    <main className="page-container page-container--narrow">
      <Header
        title="Editar tarefa"
        subtitle="Altere os dados do serviço sem perder o status atual no quadro Kanban."
        showAction={false}
      />

      <Link to="/" className="text-link">
        ← Voltar para o quadro
      </Link>

      {error && <p className="feedback feedback-error">{error}</p>}

      {loading ? (
        <p className="feedback">Carregando tarefa...</p>
      ) : task ? (
        <TaskForm
          initialValues={task}
          submitLabel="Atualizar tarefa"
          onSubmit={handleSubmit}
          loading={saving}
        />
      ) : null}
    </main>
  );
}

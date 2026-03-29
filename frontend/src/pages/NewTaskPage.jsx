import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import TaskForm from '../components/TaskForm';
import { createTask } from '../api/taskService';

export default function NewTaskPage() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(formData) {
    try {
      setLoading(true);
      setError('');
      await createTask(formData);
      navigate('/');
    } catch (requestError) {
      setError(requestError?.response?.data?.error || requestError?.response?.data?.message || 'Não foi possível salvar a tarefa. Verifique os dados informados.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="page-container page-container--narrow">
      <Header
        title="Cadastro de nova tarefa"
        subtitle="Registre um novo serviço para o marceneiro. Após salvar, a tarefa entra automaticamente na coluna A fazer."
        showAction={false}
      />

      <Link to="/" className="text-link">
        ← Voltar para o quadro
      </Link>

      {error && <p className="feedback feedback-error">{error}</p>}

      <TaskForm submitLabel="Salvar tarefa" onSubmit={handleSubmit} loading={loading} />
    </main>
  );
}

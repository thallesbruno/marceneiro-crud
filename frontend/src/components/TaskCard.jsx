import { Link } from 'react-router-dom';

const categoryLabels = {
  orcamento: 'Orçamento',
  execucao: 'Em execução',
  medicao: 'Medição',
  montagem: 'Montagem',
  acabamento: 'Acabamento',
  entrega: 'Entrega',
  outros: 'Outros'
};

const priorityLabels = {
  baixa: 'Baixa',
  media: 'Média',
  alta: 'Alta'
};

function formatCurrency(value) {
  return Number(value || 0).toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  });
}

function formatDate(dateString) {
  if (!dateString) return 'Sem prazo';

  return new Date(dateString).toLocaleDateString('pt-BR', {
    timeZone: 'UTC'
  });
}

export default function TaskCard({ task, onDragStart, onDelete }) {
  return (
    <article
      className="task-card"
      draggable
      onDragStart={(event) => onDragStart(event, task)}
    >
      <div className="task-card__badges">
        <span className="badge badge-neutral">{categoryLabels[task.category] || task.category}</span>
        <span className={`badge badge-priority badge-${task.priority}`}>{priorityLabels[task.priority]}</span>
      </div>

      <h3>{task.title}</h3>
      <p className="task-card__description">{task.description || 'Sem descrição cadastrada.'}</p>

      <dl className="task-card__details">
        <div>
          <dt>Cliente</dt>
          <dd>{task.clientName}</dd>
        </div>
        <div>
          <dt>Prazo</dt>
          <dd>{formatDate(task.dueDate)}</dd>
        </div>
        <div>
          <dt>Orçamento</dt>
          <dd>{formatCurrency(task.budgetValue)}</dd>
        </div>
      </dl>

      <div className="task-card__actions">
        <Link to={`/editar/${task._id}`} className="secondary-button">
          Editar
        </Link>
        <button type="button" className="danger-button" onClick={() => onDelete(task._id)}>
          Excluir
        </button>
      </div>
    </article>
  );
}

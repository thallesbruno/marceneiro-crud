import { Link } from 'react-router-dom';

export default function Header({ title, subtitle, showAction = true }) {
  return (
    <header className="page-header">
      <div>
        <p className="eyebrow">Controle operacional</p>
        <h1>{title}</h1>
        <p className="subtitle">{subtitle}</p>
      </div>

      {showAction && (
        <Link to="/nova-tarefa" className="primary-button">
          Nova tarefa
        </Link>
      )}
    </header>
  );
}

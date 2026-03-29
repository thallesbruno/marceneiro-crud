import { Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import NewTaskPage from './pages/NewTaskPage';
import EditTaskPage from './pages/EditTaskPage';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/nova-tarefa" element={<NewTaskPage />} />
      <Route path="/editar/:id" element={<EditTaskPage />} />
    </Routes>
  );
}

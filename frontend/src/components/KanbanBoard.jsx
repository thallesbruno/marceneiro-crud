import KanbanColumn from './KanbanColumn';

const columns = [
  { id: 'todo', title: 'A fazer' },
  { id: 'in_progress', title: 'Fazendo' },
  { id: 'validation', title: 'Em validação' },
  { id: 'done', title: 'Entregues' }
];

export default function KanbanBoard({ tasks, onMoveTask, onDeleteTask }) {
  function handleDragStart(event, task) {
    event.dataTransfer.setData('taskId', task._id);
  }

  return (
    <section className="kanban-board">
      {columns.map((column) => (
        <KanbanColumn
          key={column.id}
          column={column}
          tasks={tasks.filter((task) => task.status === column.id)}
          onDropTask={onMoveTask}
          onDragStart={handleDragStart}
          onDeleteTask={onDeleteTask}
        />
      ))}
    </section>
  );
}

import TaskCard from './TaskCard';

export default function KanbanColumn({ column, tasks, onDropTask, onDragStart, onDeleteTask }) {
  function handleDragOver(event) {
    event.preventDefault();
  }

  function handleDrop(event) {
    event.preventDefault();
    const taskId = event.dataTransfer.getData('taskId');
    if (taskId) {
      onDropTask(taskId, column.id);
    }
  }

  return (
    <section className="kanban-column" onDragOver={handleDragOver} onDrop={handleDrop}>
      <div className="kanban-column__header">
        <h2>{column.title}</h2>
        <span>{tasks.length}</span>
      </div>

      <div className="kanban-column__content">
        {tasks.length === 0 ? (
          <p className="empty-state">Nenhuma tarefa nesta etapa.</p>
        ) : (
          tasks.map((task) => (
            <TaskCard
              key={task._id}
              task={task}
              onDragStart={onDragStart}
              onDelete={onDeleteTask}
            />
          ))
        )}
      </div>
    </section>
  );
}

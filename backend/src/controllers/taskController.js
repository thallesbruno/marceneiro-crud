const Task = require('../models/Task');

async function listTasks(req, res) {
  try {
    const tasks = await Task.find().sort({ createdAt: -1 });
    return res.status(200).json(tasks);
  } catch (error) {
    return res.status(500).json({ message: 'Erro ao listar tarefas.', error: error.message });
  }
}

async function getTaskById(req, res) {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({ message: 'Tarefa não encontrada.' });
    }

    return res.status(200).json(task);
  } catch (error) {
    return res.status(500).json({ message: 'Erro ao buscar tarefa.', error: error.message });
  }
}

async function createTask(req, res) {
  try {
    const taskPayload = {
      ...req.body,
      status: 'todo'
    };

    if (!taskPayload.dueDate) {
      delete taskPayload.dueDate;
    }

    const task = await Task.create(taskPayload);
    return res.status(201).json(task);
  } catch (error) {
    return res.status(400).json({ message: 'Erro ao criar tarefa.', error: error.message });
  }
}

async function updateTask(req, res) {
  try {
    const payload = { ...req.body };

    if (!payload.dueDate) {
      payload.dueDate = null;
    }

    const updatedTask = await Task.findByIdAndUpdate(req.params.id, payload, {
      new: true,
      runValidators: true
    });

    if (!updatedTask) {
      return res.status(404).json({ message: 'Tarefa não encontrada.' });
    }

    return res.status(200).json(updatedTask);
  } catch (error) {
    return res.status(400).json({ message: 'Erro ao atualizar tarefa.', error: error.message });
  }
}

async function updateTaskStatus(req, res) {
  try {
    const { status } = req.body;

    const updatedTask = await Task.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    );

    if (!updatedTask) {
      return res.status(404).json({ message: 'Tarefa não encontrada.' });
    }

    return res.status(200).json(updatedTask);
  } catch (error) {
    return res.status(400).json({ message: 'Erro ao atualizar status da tarefa.', error: error.message });
  }
}

async function deleteTask(req, res) {
  try {
    const deletedTask = await Task.findByIdAndDelete(req.params.id);

    if (!deletedTask) {
      return res.status(404).json({ message: 'Tarefa não encontrada.' });
    }

    return res.status(200).json({ message: 'Tarefa removida com sucesso.' });
  } catch (error) {
    return res.status(500).json({ message: 'Erro ao remover tarefa.', error: error.message });
  }
}

module.exports = {
  listTasks,
  getTaskById,
  createTask,
  updateTask,
  updateTaskStatus,
  deleteTask
};

const mongoose = require('mongoose');

const validStatuses = ['todo', 'in_progress', 'validation', 'done'];
const validCategories = ['orcamento', 'execucao', 'medicao', 'montagem', 'acabamento', 'entrega', 'outros'];
const validPriorities = ['baixa', 'media', 'alta'];

const taskSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'O título é obrigatório.'],
      trim: true,
      maxlength: [120, 'O título deve ter no máximo 120 caracteres.']
    },
    description: {
      type: String,
      trim: true,
      maxlength: [1000, 'A descrição deve ter no máximo 1000 caracteres.']
    },
    clientName: {
      type: String,
      required: [true, 'O nome do cliente é obrigatório.'],
      trim: true,
      maxlength: [120, 'O nome do cliente deve ter no máximo 120 caracteres.']
    },
    category: {
      type: String,
      enum: validCategories,
      required: [true, 'A categoria é obrigatória.']
    },
    status: {
      type: String,
      enum: validStatuses,
      default: 'todo'
    },
    priority: {
      type: String,
      enum: validPriorities,
      default: 'media'
    },
    budgetValue: {
      type: Number,
      min: [0, 'O valor do orçamento não pode ser negativo.'],
      default: 0
    },
    dueDate: {
      type: Date
    },
    notes: {
      type: String,
      trim: true,
      maxlength: [1000, 'As observações devem ter no máximo 1000 caracteres.']
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model('Task', taskSchema);

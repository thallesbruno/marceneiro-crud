import { useEffect, useMemo, useState } from 'react';

const initialFormState = {
  title: '',
  description: '',
  clientName: '',
  category: 'orcamento',
  priority: 'media',
  budgetValue: 0,
  dueDate: '',
  notes: ''
};

export default function TaskForm({ initialValues, onSubmit, submitLabel, loading }) {
  const computedInitialValues = useMemo(
    () => ({
      ...initialFormState,
      ...initialValues,
      dueDate: initialValues?.dueDate ? initialValues.dueDate.slice(0, 10) : ''
    }),
    [initialValues]
  );

  const [formData, setFormData] = useState(computedInitialValues);

  useEffect(() => {
    setFormData(computedInitialValues);
  }, [computedInitialValues]);

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((current) => ({
      ...current,
      [name]: name === 'budgetValue' ? (value === '' ? '' : Number(value)) : value
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    onSubmit({
      ...formData,
      budgetValue: formData.budgetValue === '' ? 0 : Number(formData.budgetValue),
      dueDate: formData.dueDate ? formData.dueDate : undefined
    });
  }

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <div className="form-grid">
        <label>
          Título da tarefa
          <input name="title" value={formData.title} onChange={handleChange} required />
        </label>

        <label>
          Cliente
          <input name="clientName" value={formData.clientName} onChange={handleChange} required />
        </label>

        <label>
          Categoria
          <select name="category" value={formData.category} onChange={handleChange}>
            <option value="orcamento">Orçamento</option>
            <option value="execucao">Em execução</option>
            <option value="medicao">Medição</option>
            <option value="montagem">Montagem</option>
            <option value="acabamento">Acabamento</option>
            <option value="entrega">Entrega</option>
            <option value="outros">Outros</option>
          </select>
        </label>

        <label>
          Prioridade
          <select name="priority" value={formData.priority} onChange={handleChange}>
            <option value="baixa">Baixa</option>
            <option value="media">Média</option>
            <option value="alta">Alta</option>
          </select>
        </label>

        <label>
          Valor do orçamento
          <input
            type="number"
            name="budgetValue"
            min="0"
            step="0.01"
            value={formData.budgetValue}
            onChange={handleChange}
          />
        </label>

        <label>
          Prazo
          <input type="date" name="dueDate" value={formData.dueDate} onChange={handleChange} />
        </label>
      </div>

      <label>
        Descrição
        <textarea name="description" rows="4" value={formData.description} onChange={handleChange} />
      </label>

      <label>
        Observações
        <textarea name="notes" rows="4" value={formData.notes} onChange={handleChange} />
      </label>

      <button type="submit" className="primary-button" disabled={loading}>
        {loading ? 'Salvando...' : submitLabel}
      </button>
    </form>
  );
}

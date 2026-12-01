import { useState } from 'react';
import { Check, Edit2 } from 'lucide-react';
import './Pages.css';

const Goals = () => {
  const [goals, setGoals] = useState([
    { id: 1, name: 'Target annual return', current: 12, target: 15, unit: '%', type: 'percentage' },
    { id: 2, name: 'Total profit target', current: 3200, target: 5000, unit: '$', type: 'currency' },
  ]);
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({ name: '', current: 0, target: 0 });

  const startEdit = (goal) => {
    setEditingId(goal.id);
    setEditForm({ name: goal.name, current: goal.current, target: goal.target });
  };

  const saveEdit = (id) => {
    setGoals(goals.map((g) => (g.id === id ? { ...g, ...editForm } : g)));
    setEditingId(null);
  };

  const formatValue = (val, type, unit) => {
    if (type === 'currency') {
      return `${unit}${Number(val).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    }
    return `${Number(val).toFixed(1)}${unit}`;
  };

  return (
    <div className="page-container animate-fade-in">
      <header className="page-header">
        <div>
          <h1 className="page-title">Goals</h1>
          <p className="page-subtitle">Set and adjust your annual return and profit targets</p>
        </div>
      </header>

      <div className="card card-body narrow-column">
        <div className="stack-md">
          {goals.map((goal) => {
            const pct = goal.target > 0 ? Math.min(100, (goal.current / goal.target) * 100) : 0;
            return (
              <div key={goal.id} className="goal-card">
                {editingId === goal.id ? (
                  <div className="stack-sm">
                    <input
                      value={editForm.name}
                      onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                      placeholder="Goal name"
                      className="input-field"
                    />
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <input
                        type="number"
                        value={editForm.current}
                        onChange={(e) => setEditForm({ ...editForm, current: Number(e.target.value) })}
                        placeholder="Current"
                        className="input-field"
                      />
                      <input
                        type="number"
                        value={editForm.target}
                        onChange={(e) => setEditForm({ ...editForm, target: Number(e.target.value) })}
                        placeholder="Target"
                        className="input-field"
                      />
                    </div>
                    <div>
                      <button type="button" onClick={() => saveEdit(goal.id)} className="btn-primary btn-sm">
                        <Check size={14} strokeWidth={1.5} />
                        <span>Save</span>
                      </button>
                    </div>
                  </div>
                ) : (
                  <>
                    <div className="goal-header">
                      <span className="goal-title-group">
                        <span>{goal.name}</span>
                        <button
                          type="button"
                          onClick={() => startEdit(goal)}
                          className="icon-action-btn"
                          aria-label={`Edit ${goal.name}`}
                        >
                          <Edit2 size={14} strokeWidth={1.5} />
                        </button>
                      </span>
                      <span className="tabular text-secondary">
                        <span className="text-success font-medium">{formatValue(goal.current, goal.type, goal.unit)}</span>
                        {' / '}
                        {formatValue(goal.target, goal.type, goal.unit)}
                      </span>
                    </div>
                    <div className="goal-track">
                      <div className="goal-fill" style={{ width: `${pct}%` }} />
                    </div>
                    <div className="goal-caption tabular" style={{ marginTop: '8px' }}>
                      {pct.toFixed(1)}% of target reached
                    </div>
                  </>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Goals;

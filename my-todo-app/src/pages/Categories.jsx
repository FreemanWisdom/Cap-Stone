import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const CAT_KEY = 'taskCategories_v1';
const TASK_KEY = 'todoTasks_v1';

export default function Categories() {
  const [categories, setCategories] = useState([]);
  const [name, setName] = useState("");
  const [selected, setSelected] = useState("");
  const [tasksByDate, setTasksByDate] = useState({});
  const navigate = useNavigate();

  useEffect(() => {
    try {
      const existingCats = JSON.parse(localStorage.getItem(CAT_KEY) || '[]');
      const existingTasks = JSON.parse(localStorage.getItem(TASK_KEY) || '{}');

      // If no categories exist, seed defaults
      if (!existingCats || existingCats.length === 0) {
        const seedCats = ["Work", "Personal", "Shopping", "Health", "Study"];
        localStorage.setItem(CAT_KEY, JSON.stringify(seedCats));
        setCategories(seedCats);
      } else {
        setCategories(existingCats);
      }

      // If no tasks exist, seed 5 sample tasks across dates and categories
      const hasTasks = existingTasks && Object.keys(existingTasks).length > 0;
      if (!hasTasks) {
        const seedTasks = {};
        const today = new Date();
        const sample = [
          { text: 'Finish project writeup', category: 'Work', daysOffset: 0, time: '09:00' },
          { text: 'Grocery run', category: 'Shopping', daysOffset: 0, time: '17:30' },
          { text: 'Gym session', category: 'Health', daysOffset: 1, time: '18:00' },
          { text: 'Read chapter 5', category: 'Study', daysOffset: 2, time: '20:00' },
          { text: 'Call family', category: 'Personal', daysOffset: 0, time: '19:00' }
        ];

        sample.forEach((s) => {
          const d = new Date(today);
          d.setDate(d.getDate() + s.daysOffset);
          const key = d.toISOString().slice(0, 10);
          const item = { id: Date.now() + Math.random(), text: s.text, completed: false, createdAt: new Date().toISOString(), category: s.category, time: s.time };
          seedTasks[key] = seedTasks[key] ? [item, ...seedTasks[key]] : [item];
        });

        localStorage.setItem(TASK_KEY, JSON.stringify(seedTasks));
        setTasksByDate(seedTasks);
      } else {
        setTasksByDate(existingTasks);
      }
    } catch (e) { console.error(e); }
  }, []);

  useEffect(() => {
    localStorage.setItem(CAT_KEY, JSON.stringify(categories));
  }, [categories]);

  const addCategory = () => {
    const v = name.trim();
    if (!v || categories.includes(v)) return;
    setCategories((c) => [...c, v]);
    setName("");
  };

  const removeCategory = (c) => {
    setCategories((cats) => cats.filter((x) => x !== c));
  };

  const tasksForCategory = (cat) => {
    return Object.values(tasksByDate).flat().filter((t) => t.category === cat);
  };

  return (
    <div className="dashboard animate-slide-up">
      {/* Header Card */}
      <div className="glass-card" style={{ gridColumn: 'span 12', padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1.5rem', background: 'var(--gradient-glass)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h2 className="text-gradient" style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>Categories</h2>
            <p style={{ color: 'var(--text-secondary)' }}>Manage your tasks by distinct areas.</p>
          </div>
          <div style={{ fontSize: '3rem', opacity: 0.8 }}>🗂️</div>
        </div>

        <div className="todo-input" style={{ marginTop: '1rem', background: 'var(--bg-input)', padding: '0.5rem', borderRadius: 'var(--radius-md)' }}>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Create a new category..."
            style={{ flex: 1, background: 'transparent', border: 'none', fontSize: '1rem' }}
          />
          <button className="btn-primary" onClick={addCategory} style={{ padding: '0.6rem 1.5rem' }}>Create</button>
        </div>
      </div>

      {/* Main Content Grid */}
      <div style={{ gridColumn: 'span 12', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>

        {/* Categories List */}
        <div className="glass-card" style={{ padding: '1.5rem', height: 'fit-content' }}>
          <h3 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span>Your Collections</span>
            <span style={{ fontSize: '0.8rem', background: 'var(--bg-body)', padding: '2px 8px', borderRadius: '10px', color: 'var(--text-secondary)' }}>{categories.length}</span>
          </h3>
          <ul className="todo-list">
            {categories.map((c) => (
              <li key={c}
                className="todo-item hover-scale"
                style={{
                  cursor: 'pointer',
                  borderColor: selected === c ? 'var(--primary-color)' : '',
                  background: selected === c ? 'rgba(99, 102, 241, 0.05)' : '',
                  transition: 'all 0.2s',
                  padding: '1rem'
                }}
                onClick={() => setSelected(c)}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
                  <div style={{ fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: selected === c ? 'var(--primary-color)' : 'var(--text-secondary)' }}></div>
                    {c}
                  </div>
                  <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginRight: '0.5rem' }}>{tasksForCategory(c).length} tasks</span>
                    <button className="todo-btn delete-btn" onClick={(e) => { e.stopPropagation(); removeCategory(c); }} title="Delete">🗑️</button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Selected Category Tasks */}
        <div className="glass-card" style={{ padding: '1.5rem', minHeight: '400px' }}>
          {selected ? (
            <div style={{ animation: 'fadeIn 0.5s ease' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                <h3><span className="text-gradient">{selected}</span> Tasks</h3>
              </div>

              <ul className="todo-list">
                {tasksForCategory(selected).map((t) => (
                  <li key={t.id} className={`todo-item slide-in ${t.completed ? 'completed' : ''}`} style={{ padding: '1rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <span style={{ fontSize: '1.2rem' }}>{t.completed ? '✅' : '⬜'}</span>
                      <div className="todo-text" style={{ fontSize: '1rem' }}>{t.text}</div>
                    </div>
                    {t.time && <span className="task-time" style={{ fontSize: '0.8rem', color: 'var(--primary-color)', fontWeight: 600 }}>{t.time}</span>}
                  </li>
                ))}
                {tasksForCategory(selected).length === 0 && (
                  <div style={{ textAlign: 'center', padding: '3rem', opacity: 0.6 }}>
                    <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>📂</div>
                    <p>No tasks here yet.</p>
                  </div>
                )}
              </ul>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', opacity: 0.5 }}>
              <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>👈</div>
              <p style={{ fontSize: '1.2rem' }}>Select a category to view tasks</p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}


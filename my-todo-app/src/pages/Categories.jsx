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
    <div className="dashboard">
      <div className="card">
        <h3>Categories</h3>
        <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder="New category" />
          <button className="add-btn" onClick={addCategory}>Add</button>
          <button className="add-btn" onClick={() => navigate('/dashboard')}>Back</button>
        </div>

        <ul className="category-list" style={{ marginTop: 16 }}>
          {categories.map((c) => (
            <li key={c} className="category-item">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>{c} <span style={{ opacity: 0.7 }}>({tasksForCategory(c).length})</span></div>
                <div>
                  <button className="todo-btn" onClick={() => setSelected(c)}>View</button>
                  <button className="todo-btn delete-btn" onClick={() => removeCategory(c)}>Delete</button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>

      {selected && (
        <div className="card">
          <h3>Tasks in "{selected}"</h3>
          <ul className="todo-list" style={{ marginTop: 12 }}>
            {tasksForCategory(selected).map((t) => (
              <li key={t.id} className={`todo-item ${t.completed ? 'completed' : ''}`}>
                <div className="todo-text">{t.text}</div>
              </li>
            ))}
            {tasksForCategory(selected).length === 0 && <p style={{ opacity: 0.7 }}>No tasks in this category yet.</p>}
          </ul>
        </div>
      )}
    </div>
  );
}

import { useState, useEffect } from "react";
import MotivationData from "../utils/MotivationData";

export default function Dashboard() {
  const [taskText, setTaskText] = useState("");
  const [tasksByDate, setTasksByDate] = useState({});
  const [categories, setCategories] = useState([]);
  const [selectedCategoryForNew, setSelectedCategoryForNew] = useState("");
  const [taskTime, setTaskTime] = useState("");
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [calendarDays, setCalendarDays] = useState([]);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [quoteIndex, setQuoteIndex] = useState(0);
  const [editTaskId, setEditTaskId] = useState(null);
  const [editText, setEditText] = useState("");
  const [editCategory, setEditCategory] = useState("");

  const STORAGE_KEY = "todoTasks_v1";

  // Helper: YYYY-MM-DD
  const keyFor = (d) => d.toISOString().slice(0, 10);

  useEffect(() => {
    // Load tasks map
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setTasksByDate(JSON.parse(raw));
    } catch (e) {
      console.error("Failed to load tasks:", e);
    }

    // Load categories
    try {
      const cats = JSON.parse(localStorage.getItem('taskCategories_v1') || '[]');
      setCategories(cats);
      if (cats.length) setSelectedCategoryForNew(cats[0]);
    } catch (e) {
      console.error('Failed to load categories', e);
    }

    // load tasks default time cleanup
    setTaskTime("");

    // Daily deterministic quote index based on today's date
    const todayKey = keyFor(new Date());
    const idx = Array.from(todayKey).reduce((s, ch) => s + ch.charCodeAt(0), 0) % MotivationData.length;
    setQuoteIndex(idx);

    generateCalendarDays(currentMonth);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasksByDate));
  }, [tasksByDate]);

  const generateCalendarDays = (baseDate) => {
    const year = baseDate.getFullYear();
    const month = baseDate.getMonth();
    const firstDay = new Date(year, month, 1);
    const startDate = new Date(firstDay);
    startDate.setDate(startDate.getDate() - firstDay.getDay());

    const days = [];
    for (let i = 0; i < 42; i++) {
      const date = new Date(startDate);
      date.setDate(startDate.getDate() + i);
      days.push({
        label: date.getDate(),
        isCurrentMonth: date.getMonth() === month,
        isToday: date.toDateString() === new Date().toDateString(),
        fullDate: date,
        key: keyFor(date)
      });
    }
    setCalendarDays(days);
  };

  const prevMonth = () => {
    const d = new Date(currentMonth);
    d.setMonth(d.getMonth() - 1);
    setCurrentMonth(d);
    generateCalendarDays(d);
  };

  const nextMonth = () => {
    const d = new Date(currentMonth);
    d.setMonth(d.getMonth() + 1);
    setCurrentMonth(d);
    generateCalendarDays(d);
  };

  const addTask = () => {
    if (!taskText.trim()) return;
    const key = keyFor(selectedDate);
    const newTask = {
      id: Date.now(),
      text: taskText.trim(),
      completed: false,
      createdAt: new Date().toISOString(),
      category: selectedCategoryForNew || null,
      time: taskTime || null,
    };
    setTasksByDate((prev) => {
      const next = { ...prev };
      next[key] = next[key] ? [newTask, ...next[key]] : [newTask];
      return next;
    });
    setTaskText("");
    setTaskTime("");
  };

  const startEdit = (task) => {
    setEditTaskId(task.id);
    setEditText(task.text);
    setEditCategory(task.category || "");
  };

  const saveEdit = (dateKey, id) => {
    setTasksByDate((prev) => {
      const next = { ...prev };
      next[dateKey] = next[dateKey].map((t) => (t.id === id ? { ...t, text: editText.trim(), category: editCategory || null } : t));
      return next;
    });
    setEditTaskId(null);
    setEditText("");
    setEditCategory("");
  };

  const cancelEdit = () => {
    setEditTaskId(null);
    setEditText("");
    setEditCategory("");
  };

  const toggleTask = (dateKey, id) => {
    setTasksByDate((prev) => {
      const next = { ...prev };
      next[dateKey] = next[dateKey].map((t) => (t.id === id ? { ...t, completed: !t.completed } : t));
      return next;
    });
  };

  const removeTask = (dateKey, id) => {
    setTasksByDate((prev) => {
      const next = { ...prev };
      next[dateKey] = next[dateKey].filter((t) => t.id !== id);
      return next;
    });
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") addTask();
  };

  const tasksFor = (d) => tasksByDate[keyFor(d)] || [];

  // Stats
  const allTasks = Object.values(tasksByDate).flat();
  const totalTasks = allTasks.length;
  const completedTasks = allTasks.filter((t) => t.completed).length;
  const completionRate = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  const todayQuote = MotivationData[quoteIndex];

  const shuffleQuote = () => {
    setQuoteIndex((i) => Math.floor(Math.random() * MotivationData.length));
  };

  const todayDisplay = new Date().toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' });

  return (
    <div className="dashboard">
      <div className="card motivation-card">
        <h3>Daily Motivation</h3>
        <div className="day-display">{todayDisplay}</div>
        <p className="motivation-quote">{todayQuote}</p>
        <div style={{ marginTop: 12 }}>
          <button className="add-btn" onClick={shuffleQuote} style={{ background: 'rgba(255,255,255,0.15)' }}>
            New Quote
          </button>
        </div>
      </div>

      <div className="card calendar-card">
        <div style={{ display: 'flex', width: '100%', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
          <div>
            <button className="add-btn" onClick={prevMonth} style={{ marginRight: 8 }}>◀</button>
            <button className="add-btn" onClick={nextMonth}>▶</button>
          </div>
          <div style={{ textAlign: 'center' }}>
            <div className="date-display">{monthNames[currentMonth.getMonth()]}</div>
            <div className="day-display">{currentMonth.getFullYear()}</div>
          </div>
          <div style={{ width: 80 }} />
        </div>

        <div className="mini-calendar">
          {dayNames.map((d) => (
            <div key={d} style={{ textAlign: 'center', fontWeight: '600', opacity: 0.8 }}>{d}</div>
          ))}
          {calendarDays.map((d) => (
            <div
              key={d.key}
              className={
                'calendar-day ' + (d.isToday ? 'today ' : '') + (d.isCurrentMonth ? '' : 'other-month ')
              }
              onClick={() => setSelectedDate(new Date(d.fullDate))}
              title={d.key}
            >
              {d.label}
            </div>
          ))}
        </div>
      </div>

      <div className="card todo-card">
        <h3>Tasks for {selectedDate.toDateString()}</h3>

        <div className="todo-input">
          <input
            value={taskText}
            onChange={(e) => setTaskText(e.target.value)}
            onKeyDown={handleKeyPress}
            placeholder="Add a new task..."
          />
          <input type="time" value={taskTime} onChange={(e) => setTaskTime(e.target.value)} style={{ padding: '0.6rem', borderRadius: 12, border: '2px solid rgba(102,126,234,0.15)', background: 'rgba(255,255,255,0.05)', color: 'inherit' }} />
          <select value={selectedCategoryForNew} onChange={(e) => setSelectedCategoryForNew(e.target.value)} style={{ padding: '0.8rem', borderRadius: 12, border: '2px solid rgba(102,126,234,0.15)', background: 'rgba(255,255,255,0.05)', color: 'inherit' }}>
            <option value="">No category</option>
            {categories.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
          <button className="add-btn" onClick={addTask}>Add</button>
        </div>

        <ul className="todo-list">
          {tasksFor(selectedDate).map((t) => (
            <li key={t.id} className={`todo-item ${t.completed ? 'completed' : ''}`}>
              {editTaskId === t.id ? (
                <div style={{ display: 'flex', gap: 8, alignItems: 'center', width: '100%' }}>
                  <input style={{ flex: 1 }} value={editText} onChange={(e) => setEditText(e.target.value)} />
                  <select value={editCategory || ""} onChange={(e) => setEditCategory(e.target.value)} style={{ padding: '0.6rem', borderRadius: 8 }}>
                    <option value="">No category</option>
                    {categories.map((c) => <option key={c} value={c}>{c}</option>)}
                  </select>
                  <button className="todo-btn" onClick={() => saveEdit(keyFor(selectedDate), t.id)}>Save</button>
                  <button className="todo-btn" onClick={cancelEdit}>Cancel</button>
                </div>
              ) : (
                <>
                  <div style={{ display: 'flex', gap: 12, alignItems: 'center', flex: 1 }}>
                    <input type="checkbox" checked={t.completed} onChange={() => toggleTask(keyFor(selectedDate), t.id)} />
                    <div className="todo-text">{t.text}</div>
                    {t.category && <div style={{ fontSize: 12, opacity: 0.8, marginLeft: 8, padding: '2px 8px', borderRadius: 8, background: 'rgba(255,255,255,0.04)' }}>{t.category}</div>}
                    {t.time && <div className="task-time">{t.time}</div>}
                  </div>
                  <div className="todo-actions">
                    <button className="todo-btn" onClick={() => startEdit(t)}>Edit</button>
                    <button className="todo-btn delete-btn" onClick={() => removeTask(keyFor(selectedDate), t.id)}>Delete</button>
                  </div>
                </>
              )}
            </li>
          ))}
        </ul>
      </div>

      <div className="card stats-card">
        <div className="stat-item">
          <div className="stat-number">{totalTasks}</div>
          <div className="stat-label">Total Tasks</div>
        </div>
        <div className="stat-item">
          <div className="stat-number">{completedTasks}</div>
          <div className="stat-label">Completed</div>
        </div>
        <div className="stat-item">
          <div className="stat-number">{completionRate}%</div>
          <div className="stat-label">Completion</div>
        </div>
      </div>
    </div>
  );
}


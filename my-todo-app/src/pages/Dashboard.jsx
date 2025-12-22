import { useState, useEffect, useContext } from "react";
import ScrollableTimePicker from "../components/ScrollableTimePicker";
import CategorySelect from "../components/CategorySelect";
import MotivationData from "../utils/MotivationData";
import { AuthContext } from "../AuthContext";

export default function Dashboard() {
  const { user } = useContext(AuthContext);
  const [taskText, setTaskText] = useState("");
  const [tasksByDate, setTasksByDate] = useState({});
  const [categories, setCategories] = useState([]);
  const [selectedCategoryForNew, setSelectedCategoryForNew] = useState("");
  const [taskTime, setTaskTime] = useState(() => {
    const now = new Date();
    let h = now.getHours();
    const m = String(now.getMinutes()).padStart(2, '0');
    const ampm = h >= 12 ? 'PM' : 'AM';
    h = h % 12;
    h = h ? h : 12;
    return `${String(h).padStart(2, '0')}:${m} ${ampm}`;
  });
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

    // load tasks default time cleanup - keep current time
    // setTaskTime("");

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

  // Time based greeting
  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good Morning' : hour < 18 ? 'Good Afternoon' : 'Good Evening';

  // Formatted date for header
  const headerDate = new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

  return (
    <div className="dashboard animate-slide-up">
      {/* Welcome Section */}
      <div className="glass-card" style={{ gridColumn: 'span 12', padding: '2.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: 'var(--gradient-glass)', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'relative', zIndex: 2 }}>
          <h1 className="text-gradient" style={{ fontSize: '3rem', marginBottom: '0.5rem', lineHeight: 1.1 }}>{greeting},<br />{user?.name || 'Friend'}!</h1>
          <p style={{ color: 'var(--text-primary)', fontSize: '1.2rem', opacity: 0.9, fontWeight: 500 }}>
            <span style={{ marginRight: '0.5rem' }}>📅</span> {headerDate}
          </p>
        </div>
        <div style={{ fontSize: '5rem', opacity: 0.8, filter: 'drop-shadow(0 0 20px rgba(255,255,255,0.3))' }}>✨</div>
      </div>

      {/* Motivation Card */}
      <div className="glass-card motivation-card delay-1">
        <div style={{ position: 'relative', zIndex: 2, padding: '2rem' }}>
          <h3 style={{ fontSize: '1rem', textTransform: 'uppercase', letterSpacing: '2px', opacity: 0.8, marginBottom: '1rem' }}>Daily Wisdom</h3>
          <p className="motivation-quote" style={{ fontSize: '1.5rem' }}>"{todayQuote}"</p>
          <div style={{ marginTop: '1.5rem' }}>
            <button onClick={shuffleQuote} className="btn-primary hover-scale" style={{ fontSize: '0.9rem', padding: '0.6rem 1.5rem', borderRadius: '30px' }}>
              Inspire Me 🎲
            </button>
          </div>
        </div>
      </div>

      {/* Calendar Card */}
      <div className="glass-card calendar-card delay-2" style={{ padding: '2rem' }}>
        <div style={{ display: 'flex', width: '100%', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', paddingBottom: '1rem', borderBottom: '1px solid var(--border-color)' }}>
          <button onClick={prevMonth} style={{ background: 'var(--bg-input)', border: 'none', width: '36px', height: '36px', borderRadius: '50%', cursor: 'pointer', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all 0.2s' }} className="hover-scale">‹</button>
          <div style={{ textAlign: 'center' }}>
            <div className="text-gradient" style={{ fontSize: '1.5rem', fontWeight: '800' }}>{monthNames[currentMonth.getMonth()]}</div>
            <div style={{ color: 'var(--text-secondary)', fontWeight: '500', fontSize: '0.9rem' }}>{currentMonth.getFullYear()}</div>
          </div>
          <button onClick={nextMonth} style={{ background: 'var(--bg-input)', border: 'none', width: '36px', height: '36px', borderRadius: '50%', cursor: 'pointer', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all 0.2s' }} className="hover-scale">›</button>
        </div>

        <div className="mini-calendar">
          {dayNames.map((d) => (
            <div key={d} style={{ textAlign: 'center', fontWeight: '700', color: 'var(--text-secondary)', fontSize: '0.75rem', textTransform: 'uppercase', paddingBottom: '0.5rem' }}>{d}</div>
          ))}
          {calendarDays.map((d) => {
            const isSelected = keyFor(new Date(d.fullDate)) === keyFor(selectedDate);
            return (
              <div
                key={d.key}
                className={`calendar-day ${d.isToday ? 'today' : ''} ${d.isCurrentMonth ? '' : 'other-month'} ${isSelected ? 'selected' : ''}`}
                onClick={() => setSelectedDate(new Date(d.fullDate))}
                title={d.key}
              >
                {d.label}
              </div>
            );
          })}
        </div>
      </div>

      {/* Todo List Card */}
      <div className="glass-card todo-card delay-3" style={{ padding: '2rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '1.5rem' }}>
          <h3>
            Tasks <span style={{ fontSize: '1rem', fontWeight: 400, color: 'var(--text-secondary)' }}>for</span> <span className="text-gradient">{selectedDate.toDateString()}</span>
          </h3>
          <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', padding: '0.25rem 0.75rem', background: 'var(--bg-input)', borderRadius: '20px' }}>{tasksFor(selectedDate).length} Items</span>
        </div>

        <div className="todo-input" style={{ background: 'var(--bg-input)', padding: '1rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)', boxShadow: 'var(--shadow-sm)' }}>
          <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.5rem' }}>
            <input
              type="text"
              value={taskText}
              onChange={(e) => setTaskText(e.target.value)}
              onKeyDown={handleKeyPress}
              placeholder="What needs to be done?"
              style={{ flex: 1, border: 'none', background: 'transparent', fontSize: '1rem', padding: '0.5rem' }}
            />
          </div>
          <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'space-between', borderTop: '1px solid var(--border-color)', paddingTop: '0.5rem' }}>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <ScrollableTimePicker
                value={taskTime}
                onChange={setTaskTime}
              />
              <CategorySelect
                value={selectedCategoryForNew}
                onChange={setSelectedCategoryForNew}
                categories={categories}
              />
            </div>
            <button className="btn-primary" onClick={addTask} style={{ padding: '0.4rem 1.2rem', fontSize: '0.9rem' }}>Add Task +</button>
          </div>
        </div>

        <ul className="todo-list" style={{ marginTop: '1.5rem', maxHeight: '400px', overflowY: 'auto', paddingRight: '0.5rem' }}>
          {tasksFor(selectedDate).length === 0 && (
            <div style={{ textAlign: 'center', padding: '3rem', opacity: 0.6, border: '2px dashed var(--border-color)', borderRadius: 'var(--radius-md)', marginTop: '1rem' }}>
              <div style={{ fontSize: '3rem', marginBottom: '0.5rem' }}>✨</div>
              <p>No tasks yet. Enjoy your day!</p>
            </div>
          )}
          {tasksFor(selectedDate).map((t) => (
            <li key={t.id} className={`todo-item slide-in ${t.completed ? 'completed' : ''}`} style={{ animation: 'slideRight 0.3s ease forwards', padding: '1rem', marginBottom: '0.75rem', background: 'var(--bg-glass)', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-color)' }}>
              {editTaskId === t.id ? (
                <div style={{ display: 'flex', gap: 8, alignItems: 'center', width: '100%', flexWrap: 'wrap' }}>
                  <input style={{ flex: 1, minWidth: '150px' }} value={editText} onChange={(e) => setEditText(e.target.value)} />
                  <div style={{ display: 'flex', gap: 8 }}>
                    <button className="btn-primary" style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem' }} onClick={() => saveEdit(keyFor(selectedDate), t.id)}>Save</button>
                    <button className="btn-danger" style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem' }} onClick={cancelEdit}>Cancel</button>
                  </div>
                </div>
              ) : (
                <>
                  <div style={{ display: 'flex', gap: 12, alignItems: 'center', flex: 1, overflow: 'hidden' }}>
                    <div className="checkbox-wrapper-12">
                      <div className="cbx">
                        <input id={`cbx-${t.id}`} type="checkbox" checked={t.completed} onChange={() => toggleTask(keyFor(selectedDate), t.id)} />
                        <label htmlFor={`cbx-${t.id}`}></label>
                        <svg width="15" height="14" viewBox="0 0 15 14" fill="none">
                          <path d="M2 8.36364L6.23077 12L13 2"></path>
                        </svg>
                      </div>
                    </div>

                    <div className="todo-content" style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                      <span className="todo-text" title={t.text} style={{ fontSize: '1rem', fontWeight: 500, textDecoration: t.completed ? 'line-through' : 'none', color: t.completed ? 'var(--text-secondary)' : 'var(--text-primary)' }}>{t.text}</span>
                      <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                        {t.time && <span style={{ fontSize: '0.75rem', display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--text-secondary)' }}>🕒 {t.time}</span>}
                        {t.category && <span style={{ fontSize: '0.7rem', background: 'rgba(99, 102, 241, 0.1)', color: 'var(--primary-color)', padding: '2px 8px', borderRadius: '12px', fontWeight: 600 }}>{t.category}</span>}
                      </div>
                    </div>
                  </div>
                  <div className="todo-actions">
                    <button className="todo-btn" onClick={() => startEdit(t)} title="Edit">✏️</button>
                    <button className="todo-btn delete-btn" onClick={() => removeTask(keyFor(selectedDate), t.id)} title="Delete">🗑️</button>
                  </div>
                </>
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}



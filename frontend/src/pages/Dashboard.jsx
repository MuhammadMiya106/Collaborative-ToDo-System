import { useCallback, useEffect, useMemo, useState } from 'react';
import {
    CalendarDays,
    Check,
    CheckCheck,
    Circle,
    ClipboardList,
    Clock3,
    LayoutGrid,
    ListTodo,
    LogOut,
    Plus,
    Search,
    SquareCheckBig,
    Trash2,
    Pencil,
    X,
    Sparkles
} from 'lucide-react';

import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';
import TaskModal from '../components/TaskModal';

function dateLabel(value) {
    if (!value) return 'No due date';

    return new Date(value).toLocaleDateString(undefined, {
        month: 'short',
        day: 'numeric',
        year: 'numeric'
    });
}

function Skeletons() {
    return (
        <div className="task-grid">
            {[1, 2, 3].map(n => (
                <div className="task-skeleton" key={n}>
                    <i />
                    <i />
                    <i />
                </div>
            ))}
        </div>
    );
}

export default function Dashboard() {
    const { user, logout } = useAuth();

    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [notice, setNotice] = useState('');
    const [modal, setModal] = useState(null);
    const [saving, setSaving] = useState(false);
    const [filter, setFilter] = useState('all');
    const [query, setQuery] = useState('');

    const loadTasks = useCallback(async () => {
        setLoading(true);
        setError('');

        try {
            const data = await api('/tasks');
            setTasks(data.tasks);
        } catch (e) {
            setError(e.message);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        loadTasks();
    }, [loadTasks]);

    const completed = tasks.filter(t => t.isCompleted).length;

    const filtered = useMemo(
        () => tasks.filter(t =>
            (
                filter === 'all' ||
                (filter === 'active' && !t.isCompleted) ||
                (filter === 'done' && t.isCompleted)
            ) &&
            (`${t.title} ${t.description}`.toLowerCase().includes(query.toLowerCase()))
        ),
        [tasks, filter, query]
    );

    function flash(message) {
        setNotice(message);
        window.setTimeout(() => setNotice(''), 3200);
    }

    async function saveTask(values) {
        setSaving(true);

        try {
            if (modal?._id) {
                const result = await api(`/tasks/${modal._id}`, {
                    method: 'PUT',
                    body: JSON.stringify(values)
                });

                setTasks(old =>
                    old.map(t => t._id === modal._id ? result.task : t)
                );

                flash('Your changes have been saved.');
            } else {
                const result = await api('/tasks', {
                    method: 'POST',
                    body: JSON.stringify(values)
                });

                setTasks(old => [result.task, ...old]);

                flash('Task added to your list.');
            }

            setModal(null);
        } catch (e) {
            setError(e.message);
        } finally {
            setSaving(false);
        }
    }

    async function toggle(task) {
        try {
            const result = await api(`/tasks/${task._id}/complete`, {
                method: 'PATCH'
            });

            setTasks(old =>
                old.map(t => t._id === task._id ? result.task : t)
            );

            flash(
                result.task.isCompleted
                    ? 'Nice work — task completed!'
                    : 'Task moved back to active.'
            );
        } catch (e) {
            setError(e.message);
        }
    }

    async function remove(task) {
        if (!window.confirm(`Delete “${task.title}”? This cannot be undone.`)) {
            return;
        }

        try {
            await api(`/tasks/${task._id}`, {
                method: 'DELETE'
            });

            setTasks(old => old.filter(t => t._id !== task._id));

            flash('Task deleted.');
        } catch (e) {
            setError(e.message);
        }
    }

    return (
        <div className="dashboard-shell">
            <aside className="sidebar">
                <div className="brand">
                    <span className="brand-mark">
                        <ListTodo size={20} />
                    </span>
                    taskflow
                </div>

                <div className="side-label">WORKSPACE</div>

                <button className="side-link active">
                    <LayoutGrid size={17} />
                    My tasks
                </button>

                <div className="side-bottom">
                    <div className="profile">
                        <div className="avatar">
                            {user?.name?.[0]?.toUpperCase() || 'U'}
                        </div>

                        <div className="profile-info">
                            <strong>{user?.name}</strong>
                            <small>{user?.email}</small>
                        </div>
                    </div>

                    <button className="logout" onClick={logout}>
                        <LogOut size={17} />
                        Sign out
                    </button>
                </div>
            </aside>

            <main className="dashboard-main">
                <header className="topbar">
                    <div className="breadcrumb">
                        Workspace <span>/</span> <strong>My tasks</strong>
                    </div>

                    <div className="top-date">
                        <CalendarDays size={16} />
                        {new Date().toLocaleDateString(undefined, {
                            weekday: 'short',
                            month: 'long',
                            day: 'numeric'
                        })}
                    </div>
                </header>

                <div className="content-wrap">
                    <section className="welcome-row">
                        <div>
                            <span className="eyebrow">
                                <Sparkles size={13} />
                                YOUR DAILY SPACE
                            </span>

                            <h1>
                                Good to see you, {user?.name?.split(' ')[0]}.
                            </h1>

                            <p className="muted">
                                A little progress each day adds up to big results.
                            </p>
                        </div>

                        <button
                            className="btn btn-primary"
                            onClick={() => setModal({})}
                        >
                            <Plus size={17} />
                            Add a task
                        </button>
                    </section>

                    <section className="stats-row">
                        <div className="stat-card">
                            <div className="stat-icon lavender">
                                <ClipboardList size={19} />
                            </div>

                            <div>
                                <strong>{tasks.length}</strong>
                                <span>Total tasks</span>
                            </div>
                        </div>

                        <div className="stat-card">
                            <div className="stat-icon peach">
                                <Clock3 size={19} />
                            </div>

                            <div>
                                <strong>{tasks.length - completed}</strong>
                                <span>In progress</span>
                            </div>
                        </div>

                        <div className="stat-card">
                            <div className="stat-icon mint">
                                <CheckCheck size={19} />
                            </div>

                            <div>
                                <strong>{completed}</strong>
                                <span>Completed</span>
                            </div>
                        </div>

                        <div className="progress-card">
                            <div className="progress-copy">
                                <span>YOUR PROGRESS</span>
                                <strong>
                                    {tasks.length
                                        ? Math.round(completed / tasks.length * 100)
                                        : 0}%
                                </strong>
                            </div>

                            <div className="progress-track">
                                <div
                                    style={{
                                        width: `${tasks.length
                                            ? completed / tasks.length * 100
                                            : 0}%`
                                    }}
                                />
                            </div>

                            <small>
                                {completed} of {tasks.length} tasks completed
                            </small>
                        </div>
                    </section>

                    {error && (
                        <div className="notice error" role="alert">
                            <span>{error}</span>

                            <button
                                onClick={() => setError('')}
                                aria-label="Dismiss"
                            >
                                <X size={16} />
                            </button>
                        </div>
                    )}

                    {notice && (
                        <div className="notice success" role="status">
                            <Check size={16} />
                            {notice}
                        </div>
                    )}

                    <section className="tasks-section">
                        <div className="section-heading">
                            <div>
                                <h2>Your tasks</h2>
                                <p className="muted">
                                    Keep your priorities close.
                                </p>
                            </div>

                            <div className="task-tools">
                                <div className="search-box">
                                    <Search size={16} />

                                    <input
                                        value={query}
                                        onChange={e => setQuery(e.target.value)}
                                        placeholder="Search tasks…"
                                        aria-label="Search tasks"
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="filter-row">
                            {[
                                ['all', 'All tasks'],
                                ['active', 'In progress'],
                                ['done', 'Completed']
                            ].map(([key, label]) => (
                                <button
                                    key={key}
                                    className={`filter-btn ${filter === key ? 'selected' : ''}`}
                                    onClick={() => setFilter(key)}
                                >
                                    {label}

                                    {key === 'all' && (
                                        <span>{tasks.length}</span>
                                    )}
                                </button>
                            ))}
                        </div>

                        {loading ? (
                            <Skeletons />
                        ) : filtered.length === 0 ? (
                            <div className="empty-state">
                                <div className="empty-icon">
                                    <SquareCheckBig size={25} />
                                </div>

                                <h3>
                                    {tasks.length === 0
                                        ? 'Your list starts here'
                                        : 'No tasks found'}
                                </h3>

                                <p>
                                    {tasks.length === 0
                                        ? 'Add your first task and make today count.'
                                        : 'Try another search or switch filters.'}
                                </p>

                                {tasks.length === 0 && (
                                    <button
                                        className="btn btn-primary"
                                        onClick={() => setModal({})}
                                    >
                                        <Plus size={16} />
                                        Create your first task
                                    </button>
                                )}
                            </div>
                        ) : (
                            <div className="task-grid">
                                {filtered.map(task => (
                                    <article
                                        className={`task-card ${task.isCompleted ? 'is-done' : ''}`}
                                        key={task._id}
                                    >
                                        <div className="task-card-top">
                                            <button
                                                className={`complete-toggle ${task.isCompleted ? 'checked' : ''}`}
                                                onClick={() => toggle(task)}
                                                aria-label={
                                                    task.isCompleted
                                                        ? 'Mark task active'
                                                        : 'Mark task complete'
                                                }
                                            >
                                                {task.isCompleted
                                                    ? <Check size={15} />
                                                    : <Circle size={19} />}
                                            </button>

                                            <div className="task-actions">
                                                <button
                                                    className="icon-btn"
                                                    onClick={() => setModal(task)}
                                                    aria-label="Edit task"
                                                >
                                                    <Pencil size={15} />
                                                </button>

                                                <button
                                                    className="icon-btn delete-btn"
                                                    onClick={() => remove(task)}
                                                    aria-label="Delete task"
                                                >
                                                    <Trash2 size={15} />
                                                </button>
                                            </div>
                                        </div>

                                        <h3>{task.title}</h3>

                                        <p className="task-description">
                                            {task.description || 'No description added.'}
                                        </p>

                                        <div className="task-card-footer">
                                            <span className="due-date">
                                                <CalendarDays size={14} />
                                                {dateLabel(task.dueDate)}
                                            </span>

                                            <span
                                                className={`status ${task.isCompleted
                                                    ? 'status-done'
                                                    : 'status-active'}`}
                                            >
                                                {task.isCompleted
                                                    ? 'Completed'
                                                    : 'In progress'}
                                            </span>
                                        </div>
                                    </article>
                                ))}
                            </div>
                        )}
                    </section>

                    <footer className="dashboard-footer">
                        Made for focused days <span>·</span> Taskflow workspace
                    </footer>
                </div>
            </main>

            {modal && (
                <TaskModal
                    task={modal._id ? modal : null}
                    onClose={() => setModal(null)}
                    onSave={saveTask}
                    saving={saving}
                />
            )}
        </div>
    );
}
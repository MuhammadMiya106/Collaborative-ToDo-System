import { useEffect, useState } from 'react';
import { X } from 'lucide-react';

export default function TaskModal({ task, onClose, onSave, saving }) {
    const [form, setForm] = useState({
        title: '',
        description: '',
        dueDate: ''
    });

    useEffect(() => {
        setForm({
            title: task?.title || '',
            description: task?.description || '',
            dueDate: task?.dueDate
                ? new Date(task.dueDate).toISOString().slice(0, 10)
                : ''
        });
    }, [task]);

    const change = e => setForm({
        ...form,
        [e.target.name]: e.target.value
    });

    function submit(e) {
        e.preventDefault();
        onSave({
            ...form,
            dueDate: form.dueDate || null
        });
    }

    return (
        <div
            className="modal-backdrop"
            onMouseDown={e => e.target === e.currentTarget && onClose()}
        >
            <section className="modal">
                <div className="modal-head">
                    <div>
                        <span className="eyebrow">TASK DETAILS</span>
                        <h2>{task ? 'Edit task' : 'Create a task'}</h2>
                    </div>

                    <button
                        className="icon-btn"
                        onClick={onClose}
                        aria-label="Close"
                    >
                        <X size={19} />
                    </button>
                </div>

                <form onSubmit={submit} className="task-form">
                    <label>
                        Task title
                        <input
                            autoFocus
                            name="title"
                            value={form.title}
                            onChange={change}
                            maxLength="120"
                            required
                            placeholder="e.g. Prepare project presentation"
                        />
                    </label>

                    <label>
                        Description <span className="optional">(optional)</span>
                        <textarea
                            name="description"
                            value={form.description}
                            onChange={change}
                            maxLength="1000"
                            rows="4"
                            placeholder="Add a few details…"
                        />
                    </label>

                    <label>
                        Due date <span className="optional">(optional)</span>
                        <input
                            type="date"
                            name="dueDate"
                            value={form.dueDate}
                            onChange={change}
                        />
                    </label>

                    <div className="modal-actions">
                        <button
                            type="button"
                            className="btn btn-ghost"
                            onClick={onClose}
                        >
                            Cancel
                        </button>

                        <button
                            className="btn btn-primary"
                            disabled={saving}
                        >
                            {saving
                                ? 'Saving…'
                                : task
                                    ? 'Save changes'
                                    : 'Create task'}
                        </button>
                    </div>
                </form>
            </section>
        </div>
    );
}
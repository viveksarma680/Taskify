import { useState } from "react";
import { Link } from "react-router-dom";
import { Plus, Save, LoaderCircle } from "lucide-react";

function TaskForm({
    initialData = {},
    onSubmit,
    buttonText,
    loading
}) {
    const isEditing = Boolean(initialData._id);

    const today = new Date().toLocaleDateString("en-CA");

    const [title, setTitle] = useState(
        initialData.title || ""
    );

    const [description, setDescription] = useState(
        initialData.description || ""
    );

    const [dueDate, setDueDate] = useState(
        initialData.dueDate?.slice(0, 10) || ""
    );

    const [priority, setPriority] = useState(
        initialData.priority || "Low"
    );

    const [status, setStatus] = useState(
        initialData.status || "Pending"
    );

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!title.trim()) return;

        onSubmit({
            title: title.trim(),
            description: description.trim(),
            dueDate: dueDate || null,
            priority,
            status: isEditing ? status : "Pending"
        });
    };

    return (
        <form className="task-form" onSubmit={handleSubmit}>

            <div className="form-group">
                <label htmlFor="task-title">
                    Task title <span className="required">*</span>
                </label>

                <input
                    id="task-title"
                    type="text"
                    placeholder="Enter task title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                />
            </div>

            <div className="form-group">
                <label htmlFor="task-description">
                    Description
                    <span className="optional"> (optional)</span>
                </label>

                <textarea
                    id="task-description"
                    placeholder="Add more details about your task..."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    rows={4}
                />
            </div>

            <div className="form-group">
                <label htmlFor="task-date">
                    Due date
                    <span className="optional"> (optional)</span>
                </label>

                <input
                    id="task-date"
                    type="date"
                    min={today}
                    value={dueDate}
                    onChange={(e) => setDueDate(e.target.value)}
                />
            </div>

            <div className={isEditing ? "form-row" : ""}>

                <div className="form-group">
                    <label htmlFor="task-priority">
                        Priority
                    </label>

                    <select
                        id="task-priority"
                        value={priority}
                        onChange={(e) => setPriority(e.target.value)}
                    >
                        <option value="Low">Low</option>
                        <option value="Medium">Medium</option>
                        <option value="High">High</option>
                    </select>
                </div>

                {/* Show status only when editing */}
                {isEditing && (
                    <div className="form-group">
                        <label htmlFor="task-status">
                            Status
                        </label>

                        <select
                            id="task-status"
                            value={status}
                            onChange={(e) => setStatus(e.target.value)}
                        >
                            <option value="Pending">Pending</option>
                            <option value="Completed">Completed</option>
                        </select>
                    </div>
                )}

            </div>

            <div className="form-actions">

                <Link to="/" className="cancel-button">
                    Cancel
                </Link>

                <button
                    type="submit"
                    disabled={loading || !title.trim()}
                >
                    {loading ? (
                        <>
                            <LoaderCircle
                                size={18}
                                className="spinner"
                            />
                            Saving...
                        </>
                    ) : (
                        <>
                            {isEditing
                                ? <Save size={18} />
                                : <Plus size={18} />}

                            {buttonText}
                        </>
                    )}
                </button>

            </div>

        </form>
    );
}

export default TaskForm;
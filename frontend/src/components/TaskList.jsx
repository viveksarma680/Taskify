import { Link } from "react-router-dom";
import {
    CalendarDays,
    Pencil,
    Trash2,
    Circle,
    CircleCheck,
    ClipboardList
} from "lucide-react";

function TaskList({
    tasks,
    onDelete,
    onToggleStatus,
    updatingTaskId
}) {
    if (tasks.length === 0) {
        return (
            <div className="empty-state">
                <div className="empty-icon">
                    <ClipboardList size={30} />
                </div>

                <h3>No tasks found</h3>
                <p>Create a task or change your filters.</p>
            </div>
        );
    }

    return (
        <div className="task-list">
            {tasks.map((task) => (
                <article className="task-card" key={task._id}>

                    <div className="task-card-header">

                        {/* Toggle task status */}
                        <button
                            type="button"
                            className="task-status-icon"
                            onClick={() => onToggleStatus(task)}
                            disabled={updatingTaskId !== null}
                            aria-label={
                                task.status === "Completed"
                                    ? `Mark ${task.title} as pending`
                                    : `Mark ${task.title} as completed`
                            }
                            title={
                                task.status === "Completed"
                                    ? "Mark as pending"
                                    : "Mark as completed"
                            }
                        >
                            {task.status === "Completed" ? (
                                <CircleCheck
                                    size={22}
                                    className="completed-icon"
                                />
                            ) : (
                                <Circle
                                    size={22}
                                    className="pending-icon"
                                />
                            )}
                        </button>

                        <div className="task-info">
                            <h3>{task.title}</h3>

                            {task.description && (
                                <p>{task.description}</p>
                            )}
                        </div>

                        <div className="task-actions">

                            <Link
                                to={`/tasks/${task._id}`}
                                className="edit-button"
                                aria-label={`Edit ${task.title}`}
                                title="Edit task"
                            >
                                <Pencil size={17} />
                            </Link>

                            <button
                                className="delete-button"
                                onClick={() => onDelete(task._id)}
                                aria-label={`Delete ${task.title}`}
                                title="Delete task"
                            >
                                <Trash2 size={17} />
                            </button>

                        </div>

                    </div>

                    <div className="task-card-footer">

                        <div className="task-date">
                            <CalendarDays size={16} />

                            <span>
                                {task.dueDate
                                    ? new Date(task.dueDate)
                                        .toLocaleDateString("en-GB", {
                                            day: "numeric",
                                            month: "short",
                                            year: "numeric",
                                            timeZone: "UTC"
                                        })
                                    : "No due date"}
                            </span>
                        </div>

                        <div className="task-badges">

                            <span
                                className={`task-badge priority-${task.priority.toLowerCase()}`}
                            >
                                {task.priority}
                            </span>

                            <span
                                className={`task-badge status-${task.status.toLowerCase()}`}
                            >
                                {task.status}
                            </span>

                        </div>

                    </div>

                </article>
            ))}
        </div>
    );
}

export default TaskList;
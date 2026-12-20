import { useState, useEffect } from "react";
import {
    useNavigate,
    useSearchParams,
    Link
} from "react-router-dom";

import {
    ListChecks,
    Plus,
    LogOut,
    LoaderCircle,
    CircleAlert
} from "lucide-react";

import TaskList from "../components/TaskList";
import TaskFilter from "../components/TaskFilter";
import api from "../services/api";

function Home() {
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [refresh, setRefresh] = useState(0);
    const [updatingTaskId, setUpdatingTaskId] = useState(null);

    // Read filters from URL
    const [searchParams, setSearchParams] = useSearchParams();

    const status = searchParams.get("status") || "";
    const priority = searchParams.get("priority") || "";

    const filters = {
        status,
        priority
    };

    const navigate = useNavigate();

    const user = JSON.parse(sessionStorage.getItem("user"));

    // Fetch tasks
    useEffect(() => {
        const controller = new AbortController();

        const fetchTasks = async () => {
            setLoading(true);
            setError("");

            try {
                const params = {};

                if (status) {
                    params.status = status;
                }

                if (priority) {
                    params.priority = priority;
                }

                const response = await api.get("/tasks", {
                    params,
                    signal: controller.signal
                });

                if (!controller.signal.aborted) {
                    setTasks(response.data.tasks);
                }

            } catch (error) {
                if (!controller.signal.aborted) {
                    setError(
                        error.response?.data?.message ||
                        "Failed to fetch tasks"
                    );
                }
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                    // updates the state and triggers a re-render of Home.
                }
            }
        };

        fetchTasks();

        return () => controller.abort();

    }, [status, priority, refresh]);

    // Update filters in URL
    const handleFilterChange = (name, value) => {
        setSearchParams((previous) => {
            const params = new URLSearchParams(previous);

            if (value) {
                params.set(name, value);
            } else {
                params.delete(name);
            }

            return params;
        }, { replace: true });
    };

    // Delete task
    const handleDelete = async (taskId) => {
        const confirmed = window.confirm(
            "Are you sure you want to delete this task?"
        );

        if (!confirmed) return;

        try {
            setError("");

            await api.delete(`/tasks/${taskId}`);

            setRefresh((previous) => previous + 1);

        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Failed to delete task"
            );
        }
    };

    // Toggle task status
    const handleToggleStatus = async (task) => {
        if (updatingTaskId !== null) return;

        try {
            setError("");
            setUpdatingTaskId(task._id);

            const newStatus =
                task.status === "Pending"
                    ? "Completed"
                    : "Pending";

            await api.put(`/tasks/${task._id}`, {
                status: newStatus
            });

            setLoading(true);
            setRefresh((previous) => previous + 1);

        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Failed to update task status"
            );
        } finally {
            setUpdatingTaskId(null);
        }
    };

    // Logout
    const handleLogout = () => {
        sessionStorage.removeItem("token");
        sessionStorage.removeItem("user");

        navigate("/login", { replace: true });
    };

    return (
        <div className="dashboard">

            <header className="topbar">
                <div className="topbar-inner">

                    <Link to="/" className="dashboard-brand">
                        <div className="brand-icon">
                            <ListChecks size={22} />
                        </div>
                        <span>Taskify</span>
                    </Link>

                    <div className="user-section">

                        <div className="user-avatar">
                            {user?.name?.charAt(0).toUpperCase() || "U"}
                        </div>

                        <span className="user-name">
                            {user?.name || "User"}
                        </span>

                        <button
                            className="logout-button"
                            onClick={handleLogout}
                            aria-label="Logout"
                        >
                            <LogOut size={18} />
                            <span>Logout</span>
                        </button>

                    </div>

                </div>
            </header>

            <main className="dashboard-content">

                <div className="dashboard-heading">
                    <h1>My tasks</h1>

                    <Link to="/tasks/new" className="primary-link">
                        <Plus size={20} />
                        New task
                    </Link>
                </div>

                <TaskFilter
                    filters={filters}
                    onFilterChange={handleFilterChange}
                />

                {error && (
                    <div className="error" role="alert">
                        <CircleAlert size={18} />
                        <span>{error}</span>
                    </div>
                )}

                {loading ? (
                    <div className="loading-state" role="status">
                        <LoaderCircle
                            size={24}
                            className="spinner"
                        />
                        Loading tasks...
                    </div>
                ) : (
                    <TaskList
                        tasks={tasks}  //Then Home passes the updated tasks to the child component through props:
                        onDelete={handleDelete}
                        onToggleStatus={handleToggleStatus}
                        updatingTaskId={updatingTaskId}
                    />
                )}

            </main>

        </div>
    );
}

export default Home;
import { useState, useEffect } from "react";
import {
    useParams,
    useNavigate,
    Link
} from "react-router-dom";

import {
    ArrowLeft,
    CircleAlert,
    LoaderCircle
} from "lucide-react";

import TaskForm from "../components/TaskForm";
import api from "../services/api";

function EditTask() {
    const { id } = useParams();

    const [task, setTask] = useState(null);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");

    const navigate = useNavigate();

    // Fetch existing task
    useEffect(() => {
        const controller = new AbortController();

        const fetchTask = async () => {
            setLoading(true);
            setError("");
            setTask(null);

            try {
                const response = await api.get(`/tasks/${id}`, {
                    signal: controller.signal
                });

                if (!controller.signal.aborted) {
                    setTask(response.data.task);
                }

            } catch (error) {
                if (!controller.signal.aborted) {
                    setError(
                        error.response?.data?.message ||
                        "Failed to fetch task"
                    );
                }
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        };

        fetchTask();

        return () => controller.abort();

    }, [id]);

    // Update existing task
    const handleUpdateTask = async (taskData) => {
        setSaving(true);
        setError("");

        try {
            await api.put(`/tasks/${id}`, taskData);

            navigate("/");

        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Failed to update task"
            );
        } finally {
            setSaving(false);
        }
    };

    return (
        <main className="task-page">

            <Link to="/" className="back-link">
                <ArrowLeft size={18} />
                Back to tasks
            </Link>

            <h1>Edit task</h1>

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
                    Loading task...
                </div>
            ) : task ? (
                <TaskForm
                    key={id}
                    initialData={task}
                    onSubmit={handleUpdateTask}
                    buttonText="Update task"
                    loading={saving}
                />
            ) : (
                <div className="empty-state">
                    <h3>Task unavailable</h3>
                    <Link to="/">Return to tasks</Link>
                </div>
            )}

        </main>
    );
}

export default EditTask;
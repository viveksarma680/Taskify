import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { ArrowLeft, CircleAlert } from "lucide-react";

import TaskForm from "../components/TaskForm";
import api from "../services/api";

function CreateTask() {
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();

    const handleCreateTask = async (taskData) => {
        setError("");
        setLoading(true);

        try {
            await api.post("/tasks", taskData);

            navigate("/");

        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Failed to create task"
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="task-page">

            <Link to="/" className="back-link">
                <ArrowLeft size={18} />
                Back to tasks
            </Link>

            <h1>Create task</h1>

            {error && (
                <div className="error" role="alert">
                    <CircleAlert size={18} />
                    <span>{error}</span>
                </div>
            )}

            <TaskForm
                onSubmit={handleCreateTask}
                buttonText="Create task"
                loading={loading}
            />

        </main>
    );
}

export default CreateTask;
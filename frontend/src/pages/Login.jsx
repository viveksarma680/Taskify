import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import {
    Mail,
    Lock,
    Eye,
    EyeOff,
    ArrowRight,
    LoaderCircle,
    CircleAlert
} from "lucide-react";

import AuthLayout from "../components/AuthLayout";
import api from "../services/api";

function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            const response = await api.post("/auth/login", {
                email,
                password
            });

            sessionStorage.setItem("token", response.data.token);

            sessionStorage.setItem(
                "user",
                JSON.stringify(response.data.user)
            );

            navigate("/", { replace: true });

        } catch (error) {
            setError(
                error.response?.data?.message || "Login failed"
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <AuthLayout
            title="Welcome back"
            subtitle="Sign in to manage your tasks."
        >
            {error && (
                <div className="error" role="alert">
                    <CircleAlert size={18} />
                    <span>{error}</span>
                </div>
            )}

            <form className="auth-form" onSubmit={handleLogin}>

                <div className="form-group">
                    <label htmlFor="email">Email address</label>

                    <div className="input-wrapper">
                        <Mail size={19} className="input-icon" />

                        <input
                            id="email"
                            type="email"
                            placeholder="you@example.com"
                            autoComplete="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>
                </div>

                <div className="form-group">
                    <label htmlFor="password">Password</label>

                    <div className="input-wrapper password-wrapper">
                        <Lock size={19} className="input-icon" />

                        <input
                            id="password"
                            type={showPassword ? "text" : "password"}
                            placeholder="Enter your password"
                            autoComplete="current-password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />

                        <button
                            type="button"
                            className="password-toggle"
                            aria-label={
                                showPassword ? "Hide password" : "Show password"
                            }
                            onClick={() => setShowPassword(!showPassword)}
                        >
                            {showPassword
                                ? <EyeOff size={19} />
                                : <Eye size={19} />}
                        </button>
                    </div>
                </div>

                <button
                    className="auth-submit"
                    type="submit"
                    disabled={loading}
                >
                    {loading ? (
                        <>
                            <LoaderCircle size={18} className="spinner" />
                            Signing in...
                        </>
                    ) : (
                        <>
                            Sign in
                            <ArrowRight size={18} />
                        </>
                    )}
                </button>

            </form>

            <div className="auth-footer">
                Don't have an account?
                <Link to="/signup"> Create account</Link>
            </div>

        </AuthLayout>
    );
}

export default Login;
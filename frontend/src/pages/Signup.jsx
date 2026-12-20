import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import {
    UserRound,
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

function Signup() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();

    const handleSignup = async (e) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
        const response = await api.post("/auth/signup", {
            name,
            email,
            password
        });

        // Store JWT token
        sessionStorage.setItem(
            "token",
            response.data.token
        );

        // Store user information
        sessionStorage.setItem(
            "user",
            JSON.stringify(response.data.user)
        );

        // Redirect directly to dashboard
        navigate("/", { replace: true });

    } catch (error) {
        setError(
            error.response?.data?.message ||
            "Registration failed"
        );
    } finally {
        setLoading(false);
    }
};

    return (
        <AuthLayout
            title="Create your account"
            subtitle="Start organizing your tasks with Taskify."
        >
            {error && (
                <div className="error" role="alert">
                    <CircleAlert size={18} />
                    <span>{error}</span>
                </div>
            )}

            <form className="auth-form" onSubmit={handleSignup}>

                <div className="form-group">
                    <label htmlFor="name">Full name</label>

                    <div className="input-wrapper">
                        <UserRound size={19} className="input-icon" />

                        <input
                            id="name"
                            type="text"
                            placeholder="Enter your name"
                            autoComplete="name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            required
                        />
                    </div>
                </div>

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
                            placeholder="Create a password"
                            autoComplete="new-password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            minLength={8}
                            aria-describedby="password-hint"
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

                    <p id="password-hint" className="field-hint">
                        Use at least 8 characters.
                    </p>
                </div>

                <button
                    className="auth-submit"
                    type="submit"
                    disabled={loading}
                >
                    {loading ? (
                        <>
                            <LoaderCircle size={18} className="spinner" />
                            Creating account...
                        </>
                    ) : (
                        <>
                            Create account
                            <ArrowRight size={18} />
                        </>
                    )}
                </button>

            </form>

            <div className="auth-footer">
                Already have an account?
                <Link to="/login"> Sign in</Link>
            </div>

        </AuthLayout>
    );
}

export default Signup;
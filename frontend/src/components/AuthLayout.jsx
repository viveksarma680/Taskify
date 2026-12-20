import { ListChecks } from "lucide-react";

function AuthLayout({ title, subtitle, children }) {
    return (
        <main className="auth-page">
            <div className="auth-container">

                <div className="auth-brand">
                    <div className="brand-icon">
                        <ListChecks size={24} />
                    </div>
                    <span>Taskify</span>
                </div>

                <div className="auth-heading">
                    <h1>{title}</h1>
                    <p>{subtitle}</p>
                </div>

                {children}

            </div>
        </main>
    );
}

export default AuthLayout;
import axios from "axios";

const api = axios.create({
   baseURL: import.meta.env.VITE_API_URL || "http://localhost:3000",
    headers: {
        "Content-Type": "application/json"
    }
});

// Request interceptor
api.interceptors.request.use((config) => {
    const token = sessionStorage.getItem("token");

    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
});

// Response interceptor
api.interceptors.response.use(
    (response) => {
        return response;
    },
    (error) => {

        const isAuthRequest =
            error.config?.url === "/auth/login" ||
            error.config?.url === "/auth/signup";

        if (error.response?.status === 401 && !isAuthRequest) {

            sessionStorage.removeItem("token");
            sessionStorage.removeItem("user");

            window.location.replace("/login");
        }

        return Promise.reject(error);
    }
);

export default api;
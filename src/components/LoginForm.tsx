
import { useState } from "react";

interface LoginFormProps {
    onLogin: (username: string, password: string) => Promise<void>;
}

export function LoginForm({ onLogin }: LoginFormProps) {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setError("");
        setLoading(true);

        try {
            await onLogin(username, password);
        } catch (err) {
            setError(err instanceof Error ? err.message : "Помилка входу");
        } finally {
            setLoading(false);
        }
    }

    return (
        <form onSubmit={handleSubmit} className="record-form">
            <h2>Вхід до системи</h2>

            <label>
                Логін
                <input value={username} onChange={(e) => setUsername(e.target.value)} required />
            </label>

            <label>
                Пароль
                <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
            </label>

            {error && <p role="alert">{error}</p>}

            <button type="submit" disabled={loading}>
                {loading ? "Вхід..." : "Увійти"}
            </button>
        </form>
    );
}

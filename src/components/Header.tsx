import { useEffect, useState } from "react";
import type { Theme } from "../types";

interface HeaderProps {
    search: string;
    onSearchChange: (value: string) => void;
}

export function Header({ search, onSearchChange }: HeaderProps) {
    const [theme, setTheme] = useState<Theme>(() => {
        const saved = localStorage.getItem("theme");
        return saved === "light" || saved === "dark" ? saved : "light";
    });

    useEffect(() => {
        document.documentElement.dataset.theme = theme;
        localStorage.setItem("theme", theme);
    }, [theme]);

    function toggleTheme() {
        setTheme(current => current === "light" ? "dark" : "light");
    }

    return (
        <header className="app-header">
            <h1>Університетський розклад</h1>

            <nav aria-label="Головна навігація">
                <ul>
                    <li><a href="/">Головна</a></li>
                    <li><a href="/#records">Дисципліни</a></li>
                </ul>
            </nav>

            <div className="header-controls">
                <button type="button" onClick={toggleTheme}>
                    {theme === "light" ? "Темна тема" : "Світла тема"}
                </button>

                <label>
                    Пошук записів
                    <input
                        type="search"
                        value={search}
                        onChange={(event) => onSearchChange(event.target.value)}
                        placeholder="Введіть назву..."
                    />
                </label>
            </div>
        </header>
    );
}
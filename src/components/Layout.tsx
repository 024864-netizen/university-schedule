import type { ReactNode } from "react";

interface LayoutProps {
    header: ReactNode;
    children: ReactNode;
}

export function Layout({ header, children }: LayoutProps) {
    return (
        <div className="app-layout">
            <div className="layout-header">
                {header}
            </div>

            <main className="layout-main">
                {children}
            </main>

            <aside className="sidebar">
                <h2>Інформація</h2>
                <p>Тут ви можете переглядати навчальні дисципліни та інформацію про них.</p>
            </aside>

            <footer className="app-footer">
                <p>Університетський розклад — навчальний вебзастосунок</p>
            </footer>
        </div>
    );
}
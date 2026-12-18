import { Link, NavLink, Outlet, ScrollRestoration, useRevalidator } from 'react-router';
import { BookOpen, Library, Users } from 'lucide-react';
import { loadLibrary } from './api/library.js';
import { Catalog } from './pages/Catalog.jsx';
import { Book } from './pages/Book.jsx';
import { Readers } from './pages/Readers.jsx';

function Layout() {
    return (
        <>
            <header>
                <div className="shell flex flex-wrap items-center justify-between gap-2">
                    <Link className="brand flex items-center gap-3" to="/">
                        <BookOpen size={32} />
                        Lecturas para Todos
                    </Link>
                    <nav className="flex gap-2">
                        <NavLink to="/">
                            <Library />
                            Catálogo
                        </NavLink>
                        <NavLink to="/usuarios">
                            <Users />
                            Préstamos
                        </NavLink>
                    </nav>
                </div>
            </header>
            <main className="shell py-8">
                <Outlet />
            </main>
            <ScrollRestoration />
        </>
    );
}
function ErrorPage() {
    const { revalidate } = useRevalidator();
    return (
        <main className="shell py-12">
            <p role="alert">No se pudo cargar la biblioteca.</p>
            <button onClick={() => revalidate()}>Reintentar</button>
        </main>
    );
}
export const routes = [
    {
        id: 'library',
        path: '/',
        loader: loadLibrary,
        Component: Layout,
        ErrorBoundary: ErrorPage,
        hydrateFallbackElement: <p role="status">Cargando biblioteca…</p>,
        children: [
            { index: true, Component: Catalog },
            { path: 'libros/:id', Component: Book },
            { path: 'usuarios', Component: Readers },
            { path: '*', element: <Link to="/">Página no encontrada · Volver al catálogo</Link> },
        ],
    },
];

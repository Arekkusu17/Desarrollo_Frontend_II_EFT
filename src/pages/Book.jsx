import { Link, useParams, useRouteLoaderData } from 'react-router';
import { Cover } from '../components/Cover.jsx';
import { Loan } from '../components/Loan.jsx';
export function Book() {
    const { id } = useParams();
    const { books } = useRouteLoaderData('library');
    const book = books.find((item) => item.id === id);
    return (
        <>
            <Link to="/" className="underline">
                ← Volver al catálogo
            </Link>
            {book ? (
                <article className="panel mt-6">
                    <div className="flex gap-6 flex-wrap mb-8">
                        <Cover book={book} />
                        <div className="flex-1 min-w-48">
                            <span className="genre">{book.genre}</span>
                            <h1>{book.title}</h1>
                            <p>
                                {book.author} · ISBN {book.isbn}
                            </p>
                            <p className="mt-4">
                                <strong>Disponibles {book.copies - book.loans.length}</strong> ·
                                Prestadas {book.loans.length}
                            </p>
                        </div>
                    </div>
                    <h2>Préstamos activos</h2>
                    {book.loans.map((loan, index) => (
                        <Loan key={index} loan={loan} />
                    ))}
                    {!book.loans.length && <p>Sin préstamos activos.</p>}
                </article>
            ) : (
                <h1>Libro no encontrado</h1>
            )}
        </>
    );
}

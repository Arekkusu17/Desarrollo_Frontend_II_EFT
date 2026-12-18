import { Link, useRouteLoaderData } from 'react-router';
import { useDispatch, useSelector } from 'react-redux';
import { ArrowUpRight, Search } from 'lucide-react';
import { chooseGenre, setSearch, clearFilters } from '../store.js';
import { filterBooks, GENRE_LIMIT } from '../library.js';
import { Cover } from '../components/Cover.jsx';

function BookCard({ book }) {
    const available = book.copies - book.loans.length;
    return (
        <Link className="card flex gap-5" to={'/libros/' + book.id}>
            <Cover book={book} />
            <div className="flex flex-col flex-1 min-w-0">
                <div className="flex justify-between items-center">
                    <span className="genre">{book.genre}</span>
                    <ArrowUpRight size={19} />
                </div>
                <h2>{book.title}</h2>
                <p>{book.author}</p>
                <small className="mt-2">ISBN {book.isbn}</small>
                <div className="mt-auto pt-4 flex flex-wrap gap-x-3 text-sm">
                    <strong className={available ? '' : 'out'}>{available} disp.</strong>
                    <span>{book.loans.length} en préstamo</span>
                </div>
                {book.loans.length > 0 && (
                    <p className="mt-1 text-xs">{book.loans.map((loan) => loan.name).join(', ')}</p>
                )}
            </div>
        </Link>
    );
}

export function Catalog() {
    const { books } = useRouteLoaderData('library');
    const filters = useSelector((state) => state.filters);
    const dispatch = useDispatch();
    const genres = ['', ...new Set(books.map((book) => book.genre))];
    const results = filterBooks(books, filters);
    return (
        <>
            <section className="hero">
                <div className="relative z-10">
                    <h1>Catálogo de libros</h1>
                    <p>Consulta la disponibilidad y los préstamos de cada título.</p>
                    <label className="search flex items-center gap-3">
                        <Search size={21} />
                        <input
                            className="w-full min-w-0"
                            type="search"
                            aria-label="Buscar libros"
                            placeholder="Buscar por título, autor o ISBN"
                            value={filters.search}
                            onChange={(e) => dispatch(setSearch(e.target.value))}
                        />
                    </label>
                </div>
            </section>
            <div className="my-7 flex flex-wrap items-center gap-2" role="group" aria-label="Género">
                {genres.map((genre) => (
                    <button
                        key={genre}
                        aria-pressed={genre === filters.genre}
                        onClick={() => dispatch(chooseGenre(genre))}
                    >
                        {genre || 'Todos'}
                    </button>
                ))}
                <span className="ml-auto text-sm" role="status">
                    {results.length} {results.length === 1 ? 'libro' : 'libros'}
                </span>
            </div>
            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                {results.map((book) => (
                    <BookCard key={book.id} book={book} />
                ))}
            </div>
            {results.length === 0 ? (
                <div className="text-center py-8">
                    <p className="mb-4">Sin resultados para esta búsqueda.</p>
                    <button onClick={() => dispatch(clearFilters())}>Limpiar filtros</button>
                </div>
            ) : (
                <p className="text-center mt-8 text-sm">
                    Se muestran hasta {GENRE_LIMIT} libros por género.
                </p>
            )}
        </>
    );
}

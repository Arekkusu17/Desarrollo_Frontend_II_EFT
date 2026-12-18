import { Link } from 'react-router';
const formatDate = (value) => value.split('-').reverse().join('/');
export function Loan({ loan, book }) {
    return (
        <div className="border-t border-stone-200 py-4 flex flex-wrap justify-between gap-4">
            {book ? (
                <div>
                    <Link className="underline font-bold" to={'/libros/' + book.id}>
                        {book.title}
                    </Link>
                    <p>
                        {book.author} · ISBN {book.isbn}
                    </p>
                </div>
            ) : (
                <b>{loan.name}</b>
            )}
            <div>
                Préstamo {formatDate(loan.start)}
                <br />
                Devolución {formatDate(loan.due)}
            </div>
        </div>
    );
}

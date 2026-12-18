import { Link } from 'react-router';
import { Cover } from './Cover.jsx';

const formatDate = (value) => value.split('-').reverse().join('/');

export function Loan({ loan, book }) {
    const dates = (
        <div className="text-sm sm:text-base">
            Préstamo {formatDate(loan.start)}
            <br />
            Devolución {formatDate(loan.due)}
        </div>
    );

    return (
        <div className="border-t border-stone-200 py-4">
            {book ? (
                <div className="flex items-start gap-4 sm:items-center">
                    <Link
                        className="loan-cover"
                        to={'/libros/' + book.id}
                        aria-label={'Ver ' + book.title}
                    >
                        <Cover book={book} />
                    </Link>
                    <div className="grid flex-1 gap-2 sm:grid-cols-[1fr_auto] sm:items-center sm:gap-4">
                        <div>
                            <Link className="underline font-bold" to={'/libros/' + book.id}>
                                {book.title}
                            </Link>
                            <p>{book.author}</p>
                            <p className="text-sm">ISBN {book.isbn}</p>
                        </div>
                        {dates}
                    </div>
                </div>
            ) : (
                <div className="flex flex-wrap justify-between gap-4">
                    <b>{loan.name}</b>
                    {dates}
                </div>
            )}
        </div>
    );
}

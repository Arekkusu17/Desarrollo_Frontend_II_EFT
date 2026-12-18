import { useRouteLoaderData } from 'react-router';
import { Loan } from '../components/Loan.jsx';
export function Readers() {
    const { books, readers } = useRouteLoaderData('library');
    return (
        <>
            <h1>Usuarios y préstamos</h1>
            {readers.map((reader) => (
                <article className="panel mt-5" key={reader.id}>
                    <h2>{reader.name}</h2>
                    {reader.loans.map((loan, index) => (
                        <Loan
                            key={index}
                            loan={loan}
                            book={books.find((book) => book.id === loan.bookId)}
                        />
                    ))}
                    {!reader.loans.length && <p>Sin préstamos activos.</p>}
                </article>
            ))}
        </>
    );
}

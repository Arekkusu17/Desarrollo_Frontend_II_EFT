export const GENRE_LIMIT = 10;
const normalize = (value) => value.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().trim();
const isText = (value) => typeof value === 'string' && value.trim().length > 0;
function isDate(value) {
    return (
        isText(value) &&
        /^\d{4}-\d{2}-\d{2}$/.test(value) &&
        Number.isFinite(Date.parse(value)) &&
        new Date(value).toISOString().startsWith(value)
    );
}

export function buildLibrary(books, readers) {
    if (!Array.isArray(books) || !Array.isArray(readers)) throw new Error('Respuesta incompleta');
    const index = new Map();
    for (const b of books) {
        if (
            !b ||
            ![b.id, b.title, b.genre, b.author].every(isText) ||
            !/^\d{13}$/.test(b.isbn) ||
            !Number.isInteger(b.copies) ||
            b.copies < 1 ||
            index.has(b.id)
        )
            throw new Error('Libro inválido');
        index.set(b.id, { ...b, loans: [] });
    }
    const ids = new Set();
    for (const reader of readers) {
        if (
            !isText(reader?.name) ||
            !isText(reader.id) ||
            ids.has(reader.id) ||
            !Array.isArray(reader.loans)
        )
            throw new Error('Usuario inválido');
        ids.add(reader.id);
        for (const loan of reader.loans) {
            const book = index.get(loan?.bookId);
            if (
                !book ||
                book.loans.length >= book.copies ||
                !isDate(loan.start) ||
                !isDate(loan.due) ||
                loan.start > loan.due
            )
                throw new Error('Préstamo inválido');
            book.loans.push({ ...loan, name: reader.name, readerId: reader.id });
        }
    }
    return { books: [...index.values()], readers };
}

export function filterBooks(books, { genre, search }) {
    const query = normalize(search);
    const counts = new Map();
    return books.filter((book) => {
        if (genre && book.genre !== genre) return false;
        if (!normalize([book.title, book.author, book.isbn].join(' ')).includes(query)) return false;
        const count = counts.get(book.genre) ?? 0;
        counts.set(book.genre, count + 1);
        return count < GENRE_LIMIT;
    });
}

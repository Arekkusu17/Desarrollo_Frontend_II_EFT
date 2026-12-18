const novels = 'Novela';
const science = 'Ciencia ficción';
const fantasy = 'Fantasía';
const mystery = 'Misterio';

function book(id, title, author, isbn, genre, copies) {
    return { id, title, author, isbn, genre, copies };
}

export const books = [
    book('soledad', 'Cien años de soledad', 'Gabriel García Márquez', '9780307474728', novels, 5),
    book('dune', 'Dune', 'Frank Herbert', '9780441172719', science, 4),
    book('hobbit', 'El hobbit', 'J. R. R. Tolkien', '9780547928227', fantasy, 3),
    book('orient', 'Asesinato en el Orient Express', 'Agatha Christie', '9780062693662', mystery, 2),
    book('espiritus', 'La casa de los espíritus', 'Isabel Allende', '9780553383805', novels, 4),
    book('1984', '1984', 'George Orwell', '9780451524935', science, 5),
    book('viento', 'El nombre del viento', 'Patrick Rothfuss', '9780756404741', fantasy, 2),
    book('sombra', 'La sombra del viento', 'Carlos Ruiz Zafón', '9780143034902', mystery, 3),
    book('orgullo', 'Orgullo y prejuicio', 'Jane Austen', '9780141439518', novels, 4),
    book('rayuela', 'Rayuela', 'Julio Cortázar', '9788437604572', novels, 3),
    book('quijote', 'Don Quijote de la Mancha', 'Miguel de Cervantes', '9788420412146', novels, 3),
    book('crimen', 'Crimen y castigo', 'Fiódor Dostoyevski', '9780143058144', novels, 4),
    book('emma', 'Emma', 'Jane Austen', '9780141439587', novels, 2),
    book('gatsby', 'El gran Gatsby', 'F. Scott Fitzgerald', '9780743273565', novels, 2),
    book('ballena', 'Moby Dick', 'Herman Melville', '9780142437247', novels, 3),
    book('ana', 'Ana Karenina', 'León Tolstói', '9780143035008', novels, 2),
    book('mujercitas', 'Mujercitas', 'Louisa May Alcott', '9780147514011', novels, 4),
];

function loan(bookId, start, due) {
    return { bookId, start, due };
}
export const readers = [
    {
        id: '1',
        name: 'Camila Soto',
        loans: [loan('soledad', '2026-12-09', '2026-12-23'), loan('hobbit', '2026-12-12', '2026-12-26')],
    },
    {
        id: '2',
        name: 'Diego Ríos',
        loans: [loan('dune', '2026-12-10', '2026-12-24'), loan('orient', '2026-12-11', '2026-12-25')],
    },
    {
        id: '3',
        name: 'Valentina Díaz',
        loans: [loan('soledad', '2026-12-14', '2026-12-28'), loan('1984', '2026-12-14', '2026-12-28')],
    },
    { id: '4', name: 'Tomás Vega', loans: [loan('orient', '2026-12-15', '2026-12-29')] },
    { id: '5', name: 'Sofía Pérez', loans: [] },
];

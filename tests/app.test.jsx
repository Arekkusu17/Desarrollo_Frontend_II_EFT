import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createMemoryRouter, RouterProvider } from 'react-router';
import { Provider } from 'react-redux';
import { http, HttpResponse } from 'msw';
import { server } from './setup.js';
import { createStore } from '../src/store.js';
import { routes } from '../src/App.jsx';
import { filterBooks, buildLibrary } from '../src/library.js';
import { books, readers } from '../src/mocks/library.js';

function openPage(path = '/') {
    const router = createMemoryRouter(routes, { initialEntries: [path] });
    render(
        <Provider store={createStore()}>
            <RouterProvider router={router} />
        </Provider>,
    );
    return userEvent.setup();
}

test('limits each genre after searching', () => {
    expect(filterBooks(books, { genre: 'Novela', search: '' })).toHaveLength(10);
    expect(filterBooks(books, { genre: '', search: ' MUJERCITAS ' })).toEqual([books.at(-1)]);
    expect(filterBooks(books, { genre: '', search: 'garcia' })).toEqual([books[0]]);
});
test.each([
    [null, readers],
    [[{ ...books[0], copies: -1 }], []],
    [books, [{ name: ' ' }]],
    [[], readers],
    [
        [{ ...books[0], copies: 1 }],
        [{ id: '1', name: 'Ana', loans: Array(2).fill(readers[0].loans[0]) }],
    ],
    [books, [{ id: '1', name: 'Ana', loans: [{ ...readers[0].loans[0], due: '2026-02-30' }] }]],
])('rejects invalid library data %#', (items, people) =>
    expect(() => buildLibrary(items, people)).toThrow(),
);

test('filters, opens loans and keeps the genre on return', async () => {
    const user = openPage();
    await user.click(await screen.findByRole('button', { name: 'Novela' }));
    expect(screen.getByText('10 libros')).toBeInTheDocument();
    await user.click(screen.getByRole('link', { name: /Cien años/ }));
    expect(await screen.findByText('Camila Soto')).toBeInTheDocument();
    expect(screen.getByText('Disponibles 3')).toBeInTheDocument();
    await user.click(screen.getByText(/Volver/));
    expect(screen.getByText('10 libros')).toBeInTheDocument();
    await user.type(screen.getByRole('searchbox'), 'zzz');
    await user.click(screen.getByText('Limpiar filtros'));
    expect(screen.getByText('16 libros')).toBeInTheDocument();
    await user.click(screen.getByText('Préstamos'));
    expect(await screen.findByText('Sin préstamos activos.')).toBeInTheDocument();
    await user.click(screen.getByText('Dune'));
    expect(await screen.findByText('Disponibles 3')).toBeInTheDocument();
});
test('reports a missing book', async () => {
    openPage('/libros/unknown');
    expect(await screen.findByText('Libro no encontrado')).toBeInTheDocument();
});
test('recovers from a failed request', async () => {
    server.use(http.get('*/api/books', () => HttpResponse.error(), { once: true }));
    const user = openPage();
    await user.click(await screen.findByText('Reintentar'));
    expect(await screen.findByText('Catálogo de libros')).toBeInTheDocument();
});

test('matches every edition to its documented ISBN and local cover', async () => {
    const { readFileSync } = await import('node:fs');
    const sources = readFileSync('docs/portadas.md', 'utf8');
    const editions = Array.from(sources.matchAll(/\/(97\d{11})\//g), (match) => match[1]);
    expect(books.map((book) => book.isbn)).toEqual(editions);
    expect(new Set(editions).size).toBe(books.length);
    for (const book of books) {
        const cover = readFileSync(`public/covers/${book.id}.webp`);
        expect(cover.toString('ascii', 8, 12)).toBe('WEBP');
    }
});

test('shows a recoverable error when GraphQL fails', async () => {
    server.use(
        http.post('*/graphql', () => HttpResponse.json({ errors: [{ message: 'Error de consulta' }] }), {
            once: true,
        }),
    );
    const user = openPage();
    await user.click(await screen.findByText('Reintentar'));
    expect(await screen.findByText('16 libros')).toBeInTheDocument();
});

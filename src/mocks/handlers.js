import { graphql, http, HttpResponse } from 'msw';
import { books, readers } from './library.js';

export const handlers = [
    http.get(/\/api\/books$/, () => HttpResponse.json(books)),
    graphql.link(/\/graphql$/).query('GetReaders', () => HttpResponse.json({ data: { readers } })),
];

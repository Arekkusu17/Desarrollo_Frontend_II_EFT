import { ApolloClient, HttpLink, InMemoryCache, gql } from '@apollo/client';
import { buildLibrary } from '../library.js';

const GET_READERS = gql`
    query GetReaders {
        readers {
            id
            name
            loans {
                bookId
                start
                due
            }
        }
    }
`;

export async function loadLibrary({ request }) {
    const { signal } = request;
    const client = new ApolloClient({
        link: new HttpLink({ uri: new URL('graphql', document.baseURI).href }),
        cache: new InMemoryCache(),
    });
    const [response, { data }] = await Promise.all([
        fetch(new URL('api/books', document.baseURI).href, { signal }),
        client.query({
            query: GET_READERS,
            fetchPolicy: 'no-cache',
            context: { fetchOptions: { signal } },
        }),
    ]);
    if (!response.ok) throw new Error('Error al consultar el catálogo');
    return buildLibrary(await response.json(), data?.readers);
}

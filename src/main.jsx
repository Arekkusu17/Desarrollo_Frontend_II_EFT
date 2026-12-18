import { createRoot } from 'react-dom/client';
import { createHashRouter, RouterProvider } from 'react-router';
import { Provider } from 'react-redux';
import { routes } from './App.jsx';
import { createStore } from './store.js';
import '@fontsource-variable/dm-sans/index.css';
import '@fontsource-variable/fraunces/index.css';
import './styles.css';

const root = createRoot(document.getElementById('root'));
async function startApp() {
    try {
        const { worker } = await import('./mocks/browser.js');
        await worker.start({
            quiet: true,
            onUnhandledRequest: 'bypass',
            serviceWorker: { url: new URL('mockServiceWorker.js', document.baseURI).href },
        });
        root.render(
            <Provider store={createStore()}>
                <RouterProvider router={createHashRouter(routes)} />
            </Provider>,
        );
    } catch (error) {
        console.error(error);
        root.render(
            <p role="alert">
                No se pudo iniciar la biblioteca. Usa HTTPS o localhost y habilita los Service Workers.
            </p>,
        );
    }
}
void startApp();

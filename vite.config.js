import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { createInstrumenter } from 'istanbul-lib-instrument';

function coverage() {
    const instrumenter = createInstrumenter({ esModules: true, parserPlugins: ['jsx'], compact: false });
    return {
        name: 'library-coverage',
        enforce: 'pre',
        transform(code, id) {
            if (id.includes('/src/') && !id.includes('/node_modules/') && /\.jsx?$/.test(id)) {
                return instrumenter.instrumentSync(code, id);
            }
        },
    };
}

export default defineConfig(({ mode }) => ({
    base: './',
    build: {
        rolldownOptions: {
            output: {
                codeSplitting: {
                    groups: [{ name: 'apollo', test: /node_modules\/(?:@apollo|graphql|rxjs)\// }],
                },
            },
        },
    },
    plugins: [react(), tailwindcss(), mode === 'coverage' && coverage()],
    server: { host: '127.0.0.1', port: 5173, strictPort: true },
    preview: { host: '127.0.0.1' },
}));

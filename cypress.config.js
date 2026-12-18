import console from 'node:console';
import { defineConfig } from 'cypress';
import coverage from 'istanbul-lib-coverage';
import { mkdirSync, writeFileSync } from 'node:fs';

export default defineConfig({
    allowCypressEnv: false,
    video: false,
    e2e: {
        baseUrl: 'http://127.0.0.1:5173',
        supportFile: false,
        setupNodeEvents(on) {
            on('before:browser:launch', (browser, options) => {
                if (browser.name === 'electron' && browser.isHeadless) {
                    options.preferences.width = 1600;
                    options.preferences.height = 1100;
                }
                return options;
            });
            const map = coverage.createCoverageMap({});
            on('task', {
                collect(data) {
                    map.merge(data);
                    return null;
                },
            });
            on('after:run', () => {
                const summary = map.getCoverageSummary().toJSON();
                mkdirSync('coverage', { recursive: true });
                writeFileSync('coverage/cypress.json', JSON.stringify(summary, null, 2));
                console.table(summary);
                for (const metric of ['lines', 'branches', 'functions', 'statements']) {
                    if (!(summary[metric].pct > 50))
                        throw new Error('Cobertura insuficiente: ' + metric);
                }
            });
        },
    },
});

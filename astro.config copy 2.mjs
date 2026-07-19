// astro.config.mjs
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
    vite: {
        resolve: {
            alias: {
                '@components': '/src/components',
            },
        },
    },
    integrations: [
        starlight({
            title: 'My Docs',
            customCss: ['./src/styles/custom.css'],
            sidebar: [
                { label: 'Guias', items: [{ autogenerate: { directory: 'guias' } }] },
                { label: 'Referencia', items: [{ autogenerate: { directory: 'referencia' } }] },
                { label: 'Documentos', items: [{ autogenerate: { directory: 'html' } }] },
            ],
            head: [
                {
                    tag: 'script',
                    content: `
                        (function () {
                            function checkAndClearExcelData() {
                                var currentUrl = location.href;
                                var lastUrl = sessionStorage.getItem('__lastUrl');
                                if (lastUrl !== currentUrl) {
                                    sessionStorage.removeItem('excelData');
                                    sessionStorage.setItem('__lastUrl', currentUrl);
                                }
                            }
                            // Se ejecuta al cargar el script (carga completa de página)
                            checkAndClearExcelData();
                            // Se ejecuta en cada navegación SPA de Starlight (View Transitions)
                            document.addEventListener('astro:after-swap', checkAndClearExcelData);
                        })();
                    `,
                },
            ],
        }),
    ],
});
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
        }),
    ],
});

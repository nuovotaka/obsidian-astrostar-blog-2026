// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import starlightObsidian from 'starlight-obsidian';

// https://astro.build/config
export default defineConfig({
	site: 'https://nuovotaka.com/',
	integrations: [
		starlight({
			plugins: [
        // Generate the Obsidian vault pages.
        starlightObsidian({
          vault: './vault/public',
        }),
      ],
			title: 'NUOVOTAKA',

			// 日本語サイトとして設定
      locales: {
        root: {
          label: '日本語',
          lang: 'ja',
        },
      },
		}),
	],
});

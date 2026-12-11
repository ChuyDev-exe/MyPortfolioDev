// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react'
import mdx from '@astrojs/mdx';
import netlify from '@astrojs/netlify';
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  integrations: [react(), mdx()],
  // Sin Edge Functions en el proyecto: su emulador falla en dev con Deno reciente.
  adapter: netlify({ devFeatures: { images: true, environmentVariables: false, edgeFunctions: false } }),
  output: 'static',
  vite: {
    plugins: [tailwindcss()],
  },
  legacy: {}
})
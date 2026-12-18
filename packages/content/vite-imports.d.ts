//This tells TypeScript that importing a .svg or .png gives you a string, which is the URL Vite creates.

declare module "*.svg" {const src: string; export default src};
declare module "*.png" {const src: string; export default src};
declare module "*.pdf" {const src: string; export default src};

declare module "*.md?raw" {const content: string; export default content};
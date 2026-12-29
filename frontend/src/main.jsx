import { ViteReactSSG } from 'vite-react-ssg';
import './css/global.css';
import '@fontsource/josefin-sans';

import { routes } from './routes.jsx';
import { prepareClientRender } from './utils/prerender';

// Must run before ViteReactSSG: the library reads the page state when it creates the routes.
prepareClientRender();

export const createRoot = ViteReactSSG({ routes });
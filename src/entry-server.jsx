import { renderToString } from 'react-dom/server'
import App from './App.jsx'
export { FAQ } from './data.js'
export const render = () => renderToString(<App />)

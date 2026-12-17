import { hydrateRoot, createRoot } from 'react-dom/client'
import './styles.css'
import App from './App.jsx'
const el = document.getElementById('root')
el.firstElementChild ? hydrateRoot(el, <App />) : createRoot(el).render(<App />)

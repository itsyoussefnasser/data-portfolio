import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

// No StrictMode: the WebGL canvas + ScrollTrigger pins must mount exactly once.
ReactDOM.createRoot(document.getElementById('root')).render(<App />)

import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import 'i18next'; // Ensure this is imported before any components that use i18next

ReactDOM.createRoot(document.getElementById('root')).render(
    <App />
)

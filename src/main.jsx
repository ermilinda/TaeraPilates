import React from 'react';
import ReactDOM from 'react-dom/client';
import Newsletter from './components/Newsletter.jsx';
import './styles/newsletter.css';
import './styles/hero-intros.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Newsletter openingMonth={3} openingYear={2027} />
  </React.StrictMode>
);

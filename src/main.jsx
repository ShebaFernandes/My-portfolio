import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './index.css';

// StrictMode intentionally omitted: it double-invokes effects in dev, which
// would spin up two WebGL contexts / scroll instances.
ReactDOM.createRoot(document.getElementById('root')).render(<App />);

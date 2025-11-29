import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

console.log('🚀 LexDraft: Starting app...');
console.log('React version:', React.version);
console.log('ReactDOM available:', !!ReactDOM);

const rootElement = document.getElementById('root');
if (!rootElement) {
  console.error('❌ Root element not found!');
  throw new Error("Could not find root element to mount to");
}

console.log('✅ LexDraft: Root element found');

try {
  const root = ReactDOM.createRoot(rootElement);
  console.log('✅ LexDraft: React root created');

  root.render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );

  console.log('✅ LexDraft: App rendered');
} catch (error) {
  console.error('❌ LexDraft: Error during render:', error);
  rootElement.innerHTML = `
    <div style="padding: 20px; color: red; font-family: Arial;">
      <h1>Error Loading App</h1>
      <pre>${String(error)}</pre>
      <p>Check the console for more details.</p>
    </div>
  `;
}

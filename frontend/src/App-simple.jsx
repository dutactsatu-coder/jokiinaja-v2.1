import React from 'react';
import './index.css';

function App() {
  return (
    <div className="min-h-screen bg-light text-dark flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-primary mb-4">
          JokiinAja by Aqfi
        </h1>
        <p className="text-lg mb-8">
          Website sedang dalam maintenance. Silakan gunakan file debug.html untuk testing.
        </p>
        <div className="space-y-4">
          <a
            href="debug.html"
            className="inline-block px-6 py-3 bg-primary text-white rounded-lg font-semibold hover:bg-primary/80 transition-colors"
          >
            Buka Debug Version
          </a>
          <br />
          <a
            href="calculator-debug.html"
            className="inline-block px-6 py-3 bg-secondary text-white rounded-lg font-semibold hover:bg-secondary/80 transition-colors"
          >
            Test Kalkulator Saja
          </a>
        </div>
      </div>
    </div>
  );
}

export default App;
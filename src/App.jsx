import { useState } from 'react';

// Change this line and push to GitHub to show the pipeline redeploying the app.
export const APP_VERSION = 'v1.0';

export function add(a, b) {
  return a + b;
}

export default function App() {
  const [count, setCount] = useState(0);

  return (
    <main className="card">
      <h1>DevOps CI/CD Pipeline Demo</h1>
      <p className="subtitle">React app built with Docker, tested and deployed by Jenkins</p>
      <p className="version" data-testid="version">Version: {APP_VERSION}</p>

      <button onClick={() => setCount((c) => c + 1)}>Clicked {count} times</button>

      <ul className="stack">
        <li>Docker</li>
        <li>Docker Hub</li>
        <li>Jenkins</li>
        <li>Vitest</li>
      </ul>
    </main>
  );
}

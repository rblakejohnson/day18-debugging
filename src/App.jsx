import { useState } from 'react';
import BugTaxonomyDemo from './demos/BugTaxonomyDemo';
import DevToolsPlayground from './demos/DevToolsPlayground';
import ErrorTranslatorDemo from './ai_demos/ErrorTranslatorDemo';
import BrokenMovieApp from './miniproject/broken/BrokenMovieApp';
import FixedMovieApp from './miniproject/solution/FixedMovieApp';

export default function App() {
  const [activeTab, setActiveTab] = useState('demos');

  return (
    <div className="app-container">
      <header>
        <h1>Day 18: Debugging, React DevTools & Capstone Planning</h1>
        <p>Systematic troubleshooting, React component inspection, and AI-assisted error triage</p>
        <div className="mantra-banner">
          Debugging is not guessing — it is a process: Observe → Hypothesize → Test → Fix → Verify
        </div>
      </header>

      <nav className="nav-tabs">
        <button
          className={`nav-tab ${activeTab === 'demos' ? 'active' : ''}`}
          onClick={() => setActiveTab('demos')}
        >
          1. Bug Taxonomy & Logs
        </button>
        <button
          className={`nav-tab ${activeTab === 'devtools' ? 'active' : ''}`}
          onClick={() => setActiveTab('devtools')}
        >
          2. React DevTools Lab
        </button>
        <button
          className={`nav-tab ${activeTab === 'ai-errors' ? 'active' : ''}`}
          onClick={() => setActiveTab('ai-errors')}
        >
          3. Error Decoder & AI Triage
        </button>
        <button
          className={`nav-tab ${activeTab === 'miniproject' ? 'active' : ''}`}
          onClick={() => setActiveTab('miniproject')}
        >
          4. Mini-Project (Broken App)
        </button>
        <button
          className={`nav-tab ${activeTab === 'solution' ? 'active' : ''}`}
          onClick={() => setActiveTab('solution')}
        >
          5. Reference Solution
        </button>
      </nav>

      <main>
        {activeTab === 'demos' && <BugTaxonomyDemo />}
        {activeTab === 'devtools' && <DevToolsPlayground />}
        {activeTab === 'ai-errors' && <ErrorTranslatorDemo />}
        {activeTab === 'miniproject' && <BrokenMovieApp />}
        {activeTab === 'solution' && <FixedMovieApp />}
      </main>
    </div>
  );
}

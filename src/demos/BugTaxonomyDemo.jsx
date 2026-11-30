import { useState } from 'react';

// Demonstrates the 5 Core React Bug Categories & Interactive Fixes
export default function BugTaxonomyDemo() {
  // 1. State Mutation Bug vs Immutable Update
  const [brokenTasks, setBrokenTasks] = useState(['Inspect Console', 'Open DevTools']);
  const [fixedTasks, setFixedTasks] = useState(['Inspect Console', 'Open DevTools']);

  const addBrokenTask = () => {
    // ANTI-PATTERN: Mutating state array directly
    brokenTasks.push(`Buggy Task #${brokenTasks.length + 1}`);
    setBrokenTasks(brokenTasks); // Same reference -> React bails out of re-render!
    console.warn('Mutated brokenTasks array in place:', brokenTasks);
  };

  const addFixedTask = () => {
    // PATTERN: Create a new array reference
    setFixedTasks((prev) => [...prev, `Clean Task #${prev.length + 1}`]);
  };

  // 2. Event Handler Invocation Bug
  const [clickCount, setClickCount] = useState(0);

  // 3. Props Typo Bug
  function GreetingCard({ title }) {
    return (
      <div className="bug-box" style={{ marginTop: '0.5rem' }}>
        <strong>Prop received (`title`):</strong>{' '}
        {title ? <span style={{ color: '#4ade80' }}>{title}</span> : <span style={{ color: '#f87171' }}>undefined (Check prop spelling!)</span>}
      </div>
    );
  }

  return (
    <div>
      <div className="card">
        <h2>Part 2 & 3: Common React Bug Patterns & Strategic Console Logging</h2>
        <p style={{ color: '#94a3b8', marginBottom: '1rem' }}>
          Open your browser DevTools (<strong>F12 / Cmd+Opt+I</strong>) to observe Console logs and the <strong>React Components</strong> tree as you interact below.
        </p>

        <div className="grid-2">
          {/* Bug 1: State Mutation */}
          <div className="bug-box broken">
            <span className="badge red">🔴 State Mutation Bug</span>
            <h3>Mutating Array In-Place</h3>
            <p style={{ fontSize: '0.9rem', color: '#cbd5e1' }}>
              <code>tasks.push(item); setTasks(tasks);</code> keeps the exact same memory reference, so React skips re-rendering.
            </p>
            <ul style={{ margin: '0.75rem 0 0.75rem 1.25rem' }}>
              {brokenTasks.map((t, idx) => (
                <li key={idx}>{t}</li>
              ))}
            </ul>
            <button className="danger-btn" onClick={addBrokenTask}>
              Mutate State (Won't Re-render)
            </button>
          </div>

          <div className="bug-box fixed">
            <span className="badge green">✅ Immutable State Pattern</span>
            <h3>Replacing State Reference</h3>
            <p style={{ fontSize: '0.9rem', color: '#cbd5e1' }}>
              <code>setTasks(prev =&gt; [...prev, item])</code> creates a new array reference, triggering a predictable UI update.
            </p>
            <ul style={{ margin: '0.75rem 0 0.75rem 1.25rem' }}>
              {fixedTasks.map((t, idx) => (
                <li key={idx}>{t}</li>
              ))}
            </ul>
            <button className="action-btn" onClick={addFixedTask}>
              Add Task Immutably
            </button>
          </div>
        </div>
      </div>

      <div className="grid-2">
        {/* Bug 2: Props Typo */}
        <div className="card">
          <span className="badge red">🔴 Props Bug</span>
          <h3>Misspelled Prop Name</h3>
          <p style={{ fontSize: '0.9rem', color: '#cbd5e1' }}>
            Passing <code>&lt;GreetingCard titel="Hello" /&gt;</code> passes <code>undefined</code> to <code>title</code>. Inspect in React DevTools!
          </p>
          <GreetingCard titel="Hello from misspelled prop!" />
          <GreetingCard title="Hello from properly named prop!" />
        </div>

        {/* Bug 3: Event Handler */}
        <div className="card">
          <span className="badge red">🔴 Event Bug</span>
          <h3>Passing Function Reference vs Calling It</h3>
          <p style={{ fontSize: '0.9rem', color: '#cbd5e1' }}>
            Writing <code>onClick=&#123;handleClick()&#125;</code> runs immediately on render (causing infinite loops if it sets state). Always pass <code>onClick=&#123;handleClick&#125;</code>.
          </p>
          <p style={{ marginTop: '0.75rem' }}>Safe Clicks: <strong>{clickCount}</strong></p>
          <button
            className="action-btn"
            onClick={() => {
              console.log('[Event Debug] Button clicked. Previous count:', clickCount);
              setClickCount((c) => c + 1);
            }}
          >
            Increment Safely (Logs Trace)
          </button>
        </div>
      </div>
    </div>
  );
}

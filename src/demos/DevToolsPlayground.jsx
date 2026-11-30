import { useState } from 'react';

function ChildStatusBadge({ status, renderCount }) {
  return (
    <div className="bug-box" style={{ marginTop: '0.75rem' }}>
      <span className="badge blue">Child Component</span>
      <p>Received Prop <code>status</code>: <strong>{status}</strong></p>
      <p style={{ fontSize: '0.85rem', color: '#94a3b8' }}>
        Tip: Enable <strong>"Highlight updates when components render"</strong> in React DevTools ⚙️ Settings to see flashes!
      </p>
    </div>
  );
}

export default function DevToolsPlayground() {
  const [status, setStatus] = useState('Investigating');
  const [notes, setNotes] = useState('');

  return (
    <div className="card">
      <h2>Part 4 & 5: React DevTools Inspection & Systematic Checklist</h2>
      <div className="grid-2">
        <div>
          <h3>Interactive Component Tree</h3>
          <p style={{ fontSize: '0.9rem', color: '#cbd5e1', marginBottom: '0.75rem' }}>
            Select <code>DevToolsPlayground</code> in the React DevTools <strong>Components</strong> tab and try editing state directly inside DevTools!
          </p>

          <label>
            Workflow Stage (State):
            <select value={status} onChange={(e) => setStatus(e.target.value)}>
              <option value="Observe">1. Observe</option>
              <option value="Hypothesize">2. Hypothesize</option>
              <option value="Test">3. Test</option>
              <option value="Fix">4. Fix</option>
              <option value="Verify">5. Verify</option>
            </select>
          </label>

          <label>
            Scratchpad Note (Triggers Parent Re-render):
            <input
              type="text"
              placeholder="Type to watch re-render highlights..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />
          </label>

          <ChildStatusBadge status={status} />
        </div>

        <div className="bug-box">
          <h3>7-Step Debugging Checklist</h3>
          <ol className="checklist" style={{ marginTop: '0.75rem', color: '#e2e8f0' }}>
            <li><strong>Reproduce the bug</strong> consistently.</li>
            <li><strong>Read the error message</strong> (every word & line number).</li>
            <li><strong>Identify where the problem starts</strong> (component boundary).</li>
            <li><strong>Check state & props</strong> in React DevTools.</li>
            <li><strong>Trace data flow</strong> top-down from parent to child.</li>
            <li><strong>Test a hypothesis</strong> using targeted <code>console.log</code>s.</li>
            <li><strong>Fix and verify</strong> (confirm no regressions).</li>
          </ol>
          <div className="mantra-banner" style={{ marginTop: '1rem' }}>
            "Slow down and think — don’t randomly change code."
          </div>
        </div>
      </div>
    </div>
  );
}

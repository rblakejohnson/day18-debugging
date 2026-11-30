import { useState } from 'react';

const COMMON_ERRORS = [
  {
    id: 'map-undefined',
    error: "TypeError: Cannot read properties of undefined (reading 'map')",
    rootCause:
      'A component tried to call .map() on a prop or state variable before data arrived or when the parent passed undefined.',
    questions: [
      'What variable is undefined right before .map()?',
      'Where is that variable coming from (initial useState() or parent prop)?',
      'Did we initialize state as useState([]) instead of useState()?',
    ],
    fixSnippet: `// Before (Broken):
const [movies, setMovies] = useState();

// After (Safe default + optional chaining):
const [movies, setMovies] = useState([]);
{movies?.map((m) => <MovieCard key={m.id} movie={m} />)}`,
    aiPrompt:
      'Explain this React error in plain English, tell me the 3 most likely root causes in my component tree, and show how to trace it in React DevTools without rewriting my whole file: TypeError: Cannot read properties of undefined (reading "map")',
  },
  {
    id: 'too-many-rerenders',
    error: 'Error: Too many re-renders. React limits the number of renders to prevent an infinite loop.',
    rootCause:
      'A state setter was called directly during render (e.g., onClick={setCount(count + 1)} instead of onClick={() => setCount(count + 1)}).',
    questions: [
      'Did I put parentheses () after a function inside onClick={...}?',
      'Is setState called unconditionally in the component body?',
      'Does a useEffect update a dependency it is also watching?',
    ],
    fixSnippet: `// Before (Calls immediately during render!):
<button onClick={increase()}>Increase</button>

// After (Passes function reference):
<button onClick={increase}>Increase</button>`,
    aiPrompt:
      'I got "Too many re-renders" in React. Walk me through how to find which event handler or useEffect is triggering the loop.',
  },
  {
    id: 'form-reload',
    error: 'Symptom (Silent Bug): Submitting a React form refreshes the entire browser page and wipes state.',
    rootCause:
      'Native HTML <form> elements perform a GET/POST HTTP reload by default unless e.preventDefault() is called inside onSubmit.',
    questions: [
      'Does my handleSubmit function accept the event parameter (e)?',
      'Is e.preventDefault() the very first line of handleSubmit?',
      'Is the button inside the <form> using type="submit"?',
    ],
    fixSnippet: `function handleSubmit(e) {
  e.preventDefault(); // Stops browser reload!
  console.log("Submitted:", title);
}`,
    aiPrompt:
      'Why does my React form wipe out my useState values when I click Submit, and how do I verify the event object in console.log?',
  },
];

export default function ErrorTranslatorDemo() {
  const [selectedId, setSelectedId] = useState(COMMON_ERRORS[0].id);
  const [copied, setCopied] = useState(false);

  const activeItem = COMMON_ERRORS.find((item) => item.id === selectedId);

  const copyPrompt = () => {
    navigator.clipboard?.writeText(activeItem.aiPrompt);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="card">
      <h2>Part 6 + AI Workflow: Decoding React Errors & AI Root-Cause Triage</h2>
      <p style={{ color: '#94a3b8', marginBottom: '1rem' }}>
        Error messages are clues, not obstacles. Use AI as a Socratic debugging partner—ask it to explain the error and guide your inspection rather than blindly pasting fixes.
      </p>

      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1.25rem' }}>
        {COMMON_ERRORS.map((err) => (
          <button
            key={err.id}
            className={`nav-tab ${selectedId === err.id ? 'active' : ''}`}
            onClick={() => setSelectedId(err.id)}
          >
            {err.id === 'map-undefined'
              ? "Cannot read 'map' of undefined"
              : err.id === 'too-many-rerenders'
              ? 'Too many re-renders'
              : 'Form Page Refresh'}
          </button>
        ))}
      </div>

      <div className="bug-box broken" style={{ marginBottom: '1rem' }}>
        <span className="badge red">Console Error / Symptom</span>
        <pre className="code-block">{activeItem.error}</pre>
        <p><strong>Plain-English Translation:</strong> {activeItem.rootCause}</p>
      </div>

      <div className="grid-2">
        <div className="bug-box">
          <h3>3 Diagnostic Questions to Ask</h3>
          <ol className="checklist" style={{ marginTop: '0.5rem' }}>
            {activeItem.questions.map((q, i) => (
              <li key={i}>{q}</li>
            ))}
          </ol>
          <pre className="code-block">{activeItem.fixSnippet}</pre>
        </div>

        <div className="bug-box fixed">
          <span className="badge blue">AI Debugging Superpower Prompt</span>
          <h3>Ask AI to Guide, Not Guess</h3>
          <p style={{ fontSize: '0.9rem', color: '#cbd5e1', marginBottom: '0.5rem' }}>
            Copy this prompt template when troubleshooting Capstone or Mini-Project errors:
          </p>
          <pre className="code-block" style={{ whiteSpace: 'pre-wrap' }}>
            {activeItem.aiPrompt}
          </pre>
          <button className="action-btn" onClick={copyPrompt}>
            {copied ? 'Copied Prompt!' : 'Copy AI Debug Prompt'}
          </button>
        </div>
      </div>
    </div>
  );
}

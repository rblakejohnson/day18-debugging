import { useState } from "react";

function BrokenForm() {
  const [name, setName] = useState("");

  // BUG: Missing event parameter and e.preventDefault()
  function handleSubmit() {
    console.log("Submitted:", name);
  }

  return (
    <form className="bug-box" onSubmit={handleSubmit}>
      <h4>BrokenForm.jsx</h4>
      <input
        placeholder="Enter movie or task name..."
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <button className="action-btn" type="submit">
        Submit
      </button>
    </form>
  );
}

export default BrokenForm;

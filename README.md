# Day 18: Debugging and DevTools + Capstone React Project Day

> **Big Idea:** Debugging is not guessing — it is a process.  
> **Observe → Hypothesize → Test → Fix → Verify**

---

## Learning Objectives

### Explain
- What systematic debugging is and why it defines job readiness
- The 5 common types of React bugs (**State**, **Props**, **Rendering**, **Events**, **Effects**)
- How to trace data flow and bugs through a React component tree
- How React DevTools inspects live component trees, props, state, hooks, and re-renders
- How to decode runtime error messages in plain English

### Apply
- Use targeted `console.log()` statements strategically instead of logging randomly
- Use React DevTools (**Components** tab & **Highlight Updates**) to inspect live state and prop flow
- Diagnose and fix state mutation, missing `e.preventDefault()`, misspelled props, and premature event invocation
- Use AI responsibly to translate stack traces and verify root causes before applying fixes
- Plan and structure component trees and state schemas for the **Capstone Project**

---

## 3-Hour Class Schedule

| Time | Block | Activity & Focus |
| :--- | :--- | :--- |
| **0:00 – 0:20** | **Recap & Mindset** | Review Day 17 concepts; introduce the Debugging Loop (`Observe → Hypothesize → Test → Fix → Verify`) & Capstone Kickoff overview. |
| **0:20 – 1:00** | **React Demos (Parts 1–4)** | Live walkthrough of the 5 React Bug Categories, strategic `console.log()` placement, and React DevTools live inspection (`BugTaxonomyDemo` & `DevToolsPlayground`). |
| **1:00 – 1:25** | **AI Spec & Error Triage** | Decoding `Cannot read properties of undefined (reading 'map')` and `Too many re-renders`; using AI as a Socratic debugging & Capstone planning partner (`ErrorTranslatorDemo`). |
| **1:25 – 1:40** | **Break** | 15-minute recharge break. |
| **1:40 – 2:05** | **Code-Along (Exercises 1–5)** | Group fixes for State Mutation, Missing Dependencies, Prop Typos, and `onClick={fn()}` traps. |
| **2:05 – 2:45** | **Mini-Project Sprint** | Students debug `BrokenMovieApp`, `BrokenCounter`, `BrokenList`, and `BrokenForm`, and complete their **README Debug Report**. |
| **2:45 – 3:00** | **Wrap-Up & Kahoot!** | Rebuild Challenge explanations, Capstone planning check-in, and 10-question Kahoot! review. |

---

## Student Mini-Project: Debug the Broken App

### Requirements
1. **Fix all visible and runtime bugs** in `src/miniproject/broken/`:
   - `BrokenCounter.jsx` (infinite render loop from `onClick={increase()}`)
   - `BrokenList.jsx` (`undefined.map` crash)
   - `BrokenForm.jsx` (full page reload missing `e.preventDefault()`)
   - `BrokenMovieApp.jsx` (direct array mutation with `.push()` and misspelled `<MovieCard item={m} />` prop)
2. **Identify at least 3 bugs** and explain what caused them and how you fixed them.
3. **Verify functionality**: navigation works, forms submit without reloading, and movie cards render dynamically.

### Student README Debug Report Template
Copy and complete these 5 reflection questions in your submission `README.md`:
1. **What was the hardest bug to find?**
2. **What debugging strategy worked best?**
3. **How did React DevTools help?**
4. **What type of bug did you see most often?**
5. **How has your debugging confidence changed?**

---

## Quick Start & Git Setup

```bash
npm install
npm run dev
```

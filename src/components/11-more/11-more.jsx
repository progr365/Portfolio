



import { Link } from "react-router-dom";
import "./more.css";

function Todolist() {
  return (
<div className="more-page">
  <h1 className="fade-in">Welcome to To-Do List App</h1>

  <p className="intro fade-in">
    A React-based interactive To-Do list application built with Create React App.
  </p>

  {/* Site Overview */}
  <section className="fade-in">
    <h2>🔹 Site Overview</h2>
    <ul>
      <li>
        <strong>Framework:</strong> Built with React (CRA boilerplate), managing tasks dynamically.
      </li>
      <li>
        <strong>Functionality:</strong> Likely allows adding, checking-off, and removing tasks—standard To-Do app behavior.
      </li>
      <li>
        <strong>Persistence:</strong> May use browser storage or React state to keep tasks during the session.
      </li>
    </ul>
  </section>

  {/* Main Sections */}
  <section className="fade-in">
    <h2>🔹 Main Sections</h2>
    <ul>
      <li>Task Input: Adding new tasks via input field and "Add" button.</li>
      <li>Task List: Dynamic rendering of tasks with options to mark as completed or delete.</li>
      <li>Interactive State: Real-time updates in the UI based on user actions.</li>
    </ul>
  </section>

  {/* Suggested English Description */}
  <section className="fade-in">
    <h2>🔹 Suggested English Description</h2>
    <p>
      This To-Do List App is a React-based task manager that provides users with the ability
      to add, complete, and delete tasks dynamically. Bootstrapped with Create React App,
      it serves as a functional frontend demo of how React handles component state and UI updates.
    </p>
  </section>

  {/* Back Button */}
  <div className="back-btn fade-in">
    <Link to="/">⬅️ Back to the main page</Link>
  </div>
</div>
  );
}

export default Todolist;

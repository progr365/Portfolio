



import { Link } from "react-router-dom";
import "./more.css";

function Quiz() {
  return (
    <div className="more-page">
      <h1 className="fade-in">Welcome to the Quiz App</h1>

      <p className="intro fade-in">
        An interactive quiz application built with HTML, CSS, and JavaScript that tests knowledge and provides real-time results.
      </p>

      {/* Site Overview */}
      <section className="fade-in">
        <h2>🔹 Site Overview</h2>
        <ul>
          <li>
            <strong>Question Flow:</strong> Presents questions one-by-one with multiple-choice options for users to select.
          </li>
          <li>
            <strong>User Interaction:</strong> Clicking an answer updates the state, tracks score, and moves to the next question.
          </li>
          <li>
            <strong>Result Feedback:</strong> At the end, the quiz displays the user's total score and may offer options to retry.
          </li>
        </ul>
      </section>

      {/* Main Sections */}
      <section className="fade-in">
        <h2>🔹 Main Sections</h2>
        <ul>
          <li>Current question display with answer choices.</li>
          <li>Navigation controls (Next/Submit buttons) to proceed through questions.</li>
          <li>Score summary screen showing correct answers count.</li>
        </ul>
      </section>

      {/* Suggested English Description */}
      <section className="fade-in">
        <h2>🔹 Suggested English Description</h2>
        <p>
          This Quiz App offers a complete interactive experience by presenting questions and capturing user responses in real-time. Built with vanilla JavaScript, it tracks scores and delivers immediate feedback at the end, making it a practical demonstration of logic-driven UI.
        </p>
      </section>

      {/* Back Button */}
      <div className="back-btn fade-in">
        <Link to="/">⬅️ Back to the main page</Link>
      </div>
    </div>
  );
}

export default Quiz;

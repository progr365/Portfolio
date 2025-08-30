



import { Link } from "react-router-dom";
import "./more.css";

function Calculator() {
  return (
  <div className="more-page">
      <h1 className="fade-in">Welcome to the Calculator</h1>

      <p className="intro fade-in">
        A simple interactive calculator app built with HTML, CSS, and JavaScript.
      </p>

      {/* Site Overview */}
      <section className="fade-in">
        <h2>🔹 Site Overview</h2>
        <ul>
          <li>
            <strong>Layout:</strong> Basic calculator interface featuring buttons for digits (0–9), arithmetic operators (`+`, `-`, `*`, `/`), clear (`C`), and equals (`=`).
          </li>
          <li>
            <strong>Display:</strong> Shows current input and calculated results.
          </li>
          <li>
            <strong>Interactivity:</strong> Built for actual use—button presses perform real-time calculations using JavaScript.
          </li>
        </ul>
      </section>

      {/* Main Sections */}
      <section className="fade-in">
        <h2>🔹 Main Sections</h2>
        <ul>
          <li>Digit Buttons: 0 to 9 for numeric input.</li>
          <li>Operator Buttons: `+`, `-`, `*`, `/` for basic math operations.</li>
          <li>Clear Button: `C` to reset the input.</li>
          <li>Equals Button: `=` to compute the result.</li>
        </ul>
      </section>

      {/* Suggested English Description */}
      <section className="fade-in">
        <h2>🔹 Suggested English Description</h2>
        <p>
          This interactive calculator enables real-time arithmetic operations through a clean, responsive layout. Each button click updates the display and executes calculations using JavaScript, making it a fully functional demo of a web-based calculator app.
        </p>
      </section>

      {/* Back Button */}
      <div className="back-btn fade-in">
        <Link to="/">⬅️ Back to the main page</Link>
      </div>
    </div>
  );
}

export default Calculator;

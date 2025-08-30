



import { Link } from "react-router-dom";
import "./more.css";

function Tictactoc() {
  return (
      <div className="more-page">
      <h1 className="fade-in">Welcome to Tic-Tac-Toe Game</h1>

      <p className="intro fade-in">
        A classic, interactive web-based Tic-Tac-Toe game implemented with HTML, CSS, and JavaScript.
      </p>

      {/* Site Overview */}
      <section className="fade-in">
        <h2>🔹 Site Overview</h2>
        <ul>
          <li>
            <strong>Game Interface:</strong> A 3×3 grid where two players take turns marking X and O.
          </li>
          <li>
            <strong>Interactivity:</strong> Clickable cells allow real-time move placement and game state updates.
          </li>
          <li>
            <strong>Win Logic:</strong> The game detects wins across rows, columns, and diagonals, announces the result, or declares a draw.
          </li>
        </ul>
      </section>

      {/* Main Sections */}
      <section className="fade-in">
        <h2>🔹 Main Sections</h2>
        <ul>
          <li>Grid display with empty cells ready for player input.</li>
          <li>Dynamic marking of X and O on selected cells.</li>
          <li>Game-over screen showing the winner or a tie message.</li>
          <li>Option to reset or restart the game.</li>
        </ul>
      </section>

      {/* Suggested English Description */}
      <section className="fade-in">
        <h2>🔹 Suggested English Description</h2>
        <p>
          This Tic-Tac-Toe game offers a fully interactive experience with dynamic user input, real-time input validation, and instant win/tie detection. Built with HTML, CSS, and JavaScript, it’s a hands-on demonstration of front-end interaction and game logic.
        </p>
      </section>

      {/* Back Button */}
      <div className="back-btn fade-in">
        <Link to="/">⬅️ Back to the main page</Link>
      </div>
    </div>

  );
}

export default Tictactoc;

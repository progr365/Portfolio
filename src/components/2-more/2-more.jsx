

import { Link } from "react-router-dom";
import "./more.css";

function Kasper() {
  return (
    <div className="more-page">
      <h1 className="fade-in">Kasper – We Make Art</h1>

      {/* Overall Structure */}
      <section className="fade-in">
        <h2>🔹 Overall Structure</h2>
        <ul>
          <li>
            The page is a <strong>static landing website</strong> (no interactive
            functionality).
          </li>
          <li>
            It features a <strong>navigation bar</strong> with links like: Home,
            Services, Portfolio, About, Pricing, Contact.
          </li>
          <li>
            The hero section includes a bold heading:{" "}
            <em>“Hello World! We Are Kasper We Make Art.”</em>
          </li>
          <li>
            Several sections use placeholder text (Latin-style sample text such
            as <em>“Curabitur arcu erat, accumsan id imperdiet et...”</em>) to
            demonstrate layout.
          </li>
          <li>
            The <strong>Services</strong> section lists repeated headings (e.g.,
            “Vorem amet intuitive”) along with descriptive placeholder text.
          </li>
          <li>
            A highlighted part, <strong>“Our Design Comes With…”</strong>,
            displays key features in bullet points:
            <ul>
              <li>Responsive Design</li>
              <li>Modern and Clean Design</li>
              <li>Clean Code</li>
              <li>Browser Friendly</li>
            </ul>
          </li>
        </ul>
      </section>

      {/* Style and Appearance */}
      <section className="fade-in">
        <h2>🔹 Style and Appearance</h2>
        <ul>
          <li>The design follows a modern, minimal, and clean layout.</li>
          <li>
            Content is presented with large headings, short paragraphs, and
            bullet points.
          </li>
          <li>
            Visual focus is on demonstrating the structure and responsiveness of
            the layout, rather than actual interactivity.
          </li>
        </ul>
      </section>

      {/* Summary */}
      <section className="fade-in">
        <h2>🔹 Summary</h2>
        <p>
          <strong>“Kasper – We Make Art”</strong> is a static showcase page. It
          highlights a creative design agency style with sections for services,
          portfolio, about, pricing, and contact. The page demonstrates clean
          structure, modern design principles, responsiveness, and browser
          compatibility — without any practical functionality implemented.
        </p>
      </section>

      {/* Back Button */}
      <div className="back-btn fade-in">
        <Link to="/">⬅️ Back to the main page</Link>
      </div>
    </div>
  );
}

export default Kasper;

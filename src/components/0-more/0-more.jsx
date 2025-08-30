import { Link } from "react-router-dom";
import "./more.css";

function PortfolioPage() {
  return (
    <div className="more-page">
      <h1 className="fade-in">Welcome to Khaled’s Portfolio</h1>

      <p className="intro fade-in">
        A beautifully designed, fully responsive personal portfolio built with React.
      </p>

      {/* Site Overview */}
      <section className="fade-in">
        <h2>🔹 Site Overview</h2>
        <ul>
          <li>
            <strong>Framework:</strong> Built using React to structure a smooth, SPA experience.
          </li>
          <li>
            <strong>Responsive Design:</strong> Looks clean and works well across desktops, tablets, and mobile devices.
          </li>
          <li>
            <strong>Section Flow:</strong> Includes hero, about, skills, projects, contact, and social links.
          </li>
        </ul>
      </section>

      {/* Main Sections */}
      <section className="fade-in">
        <h2>🔹 Main Sections</h2>
        <ul>
          <li><strong>Hero Banner:</strong> Striking intro section with name, tagline, and call-to-action buttons.</li>
          <li><strong>About Me:</strong> A short bio outlining background and goals.</li>
          <li><strong>Skills Display:</strong> Showcases technical stack (e.g., React, CSS, JavaScript) in a clean layout.</li>
          <li><strong>Projects Gallery:</strong> Cards or tiles linking to key projects with screenshots and descriptions.</li>
          <li><strong>Contact Form/Links:</strong> Allows visitors to get in touch via email or social media icons.</li>
        </ul>
      </section>

      {/* Suggested English Description */}
      <section className="fade-in">
        <h2>🔹 Suggested English Description</h2>
        <p>
          This React-powered portfolio delivers a smooth, responsive browsing experience with structured sections for introduction, skillset, project highlights, and contact. It exemplifies modern frontend best practices—interactive yet efficient—crafted to showcase professional identity.
        </p>
      </section>

      {/* Back Button */}
      <div className="back-btn fade-in">
        <Link to="/">⬅️ Back to the main page</Link>
      </div>
    </div>
  );
}

export default PortfolioPage;

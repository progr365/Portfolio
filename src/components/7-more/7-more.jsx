



import { Link } from "react-router-dom";
import "./more.css";

function Responsive() {
  return (
     <div className="more-page">
      <h1 className="fade-in">Welcome to Responsive Project</h1>

      <p className="intro fade-in">
        A static responsive layout offering plans, features, pricing tiers, customer testimonials, and product specifications.
      </p>

      {/* Site Overview */}
      <section className="fade-in">
        <h2>🔹 Site Overview</h2>
        <ul>
          <li>
            <strong>Pricing Plans:</strong> Options like Free (10 GB), Plus ($10 — 50 GB), Premium ($20), and Ultimate ($30) each include different disk space, bandwidth, FTP accounts, databases, and a free domain.
          </li>
          <li>
            <strong>Features Section:</strong> Highlights key attributes such as Fast, Secure, and Cheap with repeated bullet descriptions.
          </li>
          <li>
            <strong>About Us:</strong> A brief Lorem Ipsum paragraph introducing the service or product.
          </li>
        </ul>
      </section>

      {/* Main Sections */}
      <section className="fade-in">
        <h2>🔹 Main Sections</h2>
        <ul>
          <li>
            <strong>Testimonials:</strong> Includes client testimonials from Ahmed, Sayed, and Khaled with placeholder text and images.
          </li>
          <li>
            <strong>Product Information:</strong> Tabs or headings like About, History, Specification, Technical, and Review with placeholder content.
          </li>
        </ul>
      </section>

      {/* Suggested English Description */}
      <section className="fade-in">
        <h2>🔹 Suggested English Description</h2>
        <p>
          This Responsive page provides a fully static, visually structured template that demonstrates pricing options, service attributes, verified testimonials, and placeholder product details. It’s styled for clarity and layout precision but lacks any functional backend or interactivity.
        </p>
      </section>

      {/* Back Button */}
      <div className="back-btn fade-in">
        <Link to="/">⬅️ Back to the main page</Link>
      </div>
    </div>

  );
}

export default Responsive;

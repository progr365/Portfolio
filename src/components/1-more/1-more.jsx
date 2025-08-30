import { Link } from "react-router-dom";
import "./more.css";
import errorAnimation from "../../animation/error.json";
import Lottie from "lottie-react";
import { myProjects } from "../3-main/myProject";   






function More() {
  return (
    <div className="more-page">
      <h1 className="fade-in">Welcome to Elzero World</h1>

      <p className="intro fade-in">
        A personal corner where the owner shares insights about life, hobbies,
        and creative pursuits.
      </p>

      {/* Site Overview */}
      <section className="fade-in">
        <h2>🔹 Site Overview</h2>
        <ul>
          <li>
            <strong>Header & Navigation:</strong> Links like Articles, Gallery,
            Features, Testimonials, Team Members, Services, Our Skills, Events,
            Pricing Plans, and a “Request a Discount” button.
          </li>
          <li>
            <strong>Hero Section:</strong> Title “Welcome, To Elzero World” +
            Subtitle “Here I am gonna share everything about my life…”
          </li>
        </ul>
      </section>

      {/* Main Sections */}
      <section className="fade-in">
        <h2>🔹 Main Sections</h2>
        <ul>
          <li>
            <strong>Articles:</strong> Placeholder entries with lorem ipsum and
            “Read More” links.
          </li>
          <li>
            <strong>Gallery:</strong> Grid of placeholder images.
          </li>
          <li>
            <strong>Features:</strong> Quality, Time, Passion.
          </li>
          <li>
            <strong>Testimonials:</strong> Feedback from developers like Mohamed
            Farag, Shady Nabil...
          </li>
          <li>
            <strong>Team Members:</strong> Placeholder names + short
            descriptions.
          </li>
          <li>
            <strong>Services:</strong> Security, Fixing Issues, Location,
            Coding, Design, Marketing.
          </li>
          <li>
            <strong>Our Skills:</strong> HTML (80%), CSS (85%) and more.
          </li>
        </ul>
      </section>

      {/* Suggested Description */}
      <section className="fade-in">
        <h2>🔹 Suggested English Description</h2>
        <p>
          Elzero World is a personal portfolio and storytelling website. It
          serves as a dynamic platform where the creator shares life updates:
          books, games, stories, and events.  
          It also highlights professional branding via blog-like Articles,
          Gallery, Features, Testimonials, Team Members, Services, and a skills
          showcase.
        </p>
      </section>

      {/* Back Button */}
      <div className="back-btn fade-in">
        <Link to="/">⬅️ Back to the main page</Link>
      </div>
    </div>
  );
}

export default More;

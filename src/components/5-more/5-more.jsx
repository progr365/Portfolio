import { Link } from "react-router-dom";
import "./more.css";

function Sass() {
  return (
<div className="more-page fade-in">
  <h1>Sass Project Overview</h1>
  <p className="intro">A static website template styled with SASS, serving as a clean and cohesive layout example.</p>


  <section>
    <h2>Overall Structure</h2>
    <p>The “Sass Project” page is a static website template styled with SASS, intended as a clean and cohesive layout example. It’s not interactive and contains sections common to marketing or portfolio sites—including services, team/players, blog posts, and contact details.</p>
  </section>


  <section>
    <h2>Top Section & Hero</h2>
    <p>Starts with a title ("Composition") and a brief placeholder text (“Lorem ipsum…”), mimicking a hero or introductory banner. There's an image placeholder beneath the text, likely intended as a visual anchor.</p>
  </section>


  <section>
    <h2>Our Services Section</h2>
    <p>Displays multiple service entries each with a heading ("Testing Title"), a short lorem ipsum description, and a "Read More…" link—ideal for expanding content.</p>
  </section>


  <section>
    <h2>Our Players / Team Section</h2>
    <p>Presents multiple entries for team members labeled <strong>Name: Khaled Ahmed</strong>, each accompanied by placeholder text and a "Read More…" link, arranged with image placeholders—simulating a team showcase.</p>
  </section>


  <section>
    <h2>Blog / Latest Updates</h2>
    <p>A section labeled "Latest Form Blog", containing a couple of blog post titles (placeholder text) and short descriptions—suggesting a news or blog feed.</p>
  </section>


  <section>
    <h2>Contact / Footer</h2>
    <ul>
      <li><strong>Address:</strong> Company Address</li>
      <li><strong>Phone:</strong> +20 123 456 789</li>
      <li><strong>Email:</strong> example@mail.com</li>
      <li><strong>Hours:</strong> Monday – Friday 08:00 – 17:00</li>
    </ul>
    <p>All Rights Reserved © 2025 — Designed By Os Template.</p>
  </section>

  <div className="back-btn">
    <Link to="/">⬅ Back to Home</Link>
  </div>
</div>

  );
}

export default Sass;

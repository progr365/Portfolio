import { Link } from "react-router-dom";
import "./more.css";

function Spacial() {
  return (
    <div className="more-page">
      <h1 className="fade-in">LocalStorage – Demo Page</h1>

      {/* Overall Structure */}
      <section className="fade-in">
        <h2>🔹 Overall Structure</h2>
        <ul>
          <li>
            The “LocalStorage Demo” page is a <strong>static web project</strong>  
            designed to showcase how data can be stored directly in the browser.  
          </li>
          <li>
            It contains a simple <strong>form-like interface</strong> where users can  
            add and manage information that persists even after refreshing the page.  
          </li>
          <li>
            The focus is entirely on <strong>visual presentation</strong> since this version  
            has no advanced backend or functional interactions.  
          </li>
        </ul>
      </section>

      {/* Content Elements */}
      <section className="fade-in">
        <h2>🔹 Content Elements</h2>
        <ul>
          <li>
            <strong>Input fields and buttons</strong> are included to represent  
            how values could be entered and stored.  
          </li>
          <li>
            A clean <strong>table-like area</strong> is used to display stored items  
            with simple styling.  
          </li>
          <li>
            Although visually resembling an actual app, it currently works only  
            as a <strong>demo layout</strong>.  
          </li>
        </ul>
      </section>

      {/* Style and Appearance */}
      <section className="fade-in">
        <h2>🔹 Style and Appearance</h2>
        <ul>
          <li>The design is <strong>minimal and functional</strong>, focusing on clarity.</li>
          <li>
            Elements are presented in <strong>cards and simple sections</strong> with consistent spacing.  
          </li>
          <li>
            It simulates how a storage-based app could look without including full logic.  
          </li>
        </ul>
      </section>

      {/* Summary */}
      <section className="fade-in">
        <h2>🔹 Summary</h2>
        <p>
          The <strong>LocalStorage Demo</strong> page acts as a static UI  
          that introduces the idea of saving data in the browser.  
          It illustrates the design concept but does not implement  
          the full storage functionality.  
        </p>
      </section>

      {/* Back Button */}
      <div className="back-btn fade-in">
        <Link to="/">⬅️ Back to the main page</Link>
      </div>
    </div>
  );
}

export default Spacial;

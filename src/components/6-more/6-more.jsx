import { Link } from "react-router-dom";
import "./more.css";

function Bootstrap() {
  return (
   <div className="more-page"> 
  <h1 className="fade-in">Welcome to Bootstrap Project</h1> 

  <p className="intro fade-in"> 
    A responsive web project designed with the Bootstrap framework, showcasing 
    modern layouts, reusable components, and a mobile-first approach. 
  </p> 

  {/* Site Overview */} 
  <section className="fade-in"> 
    <h2>🔹 Site Overview</h2> 
    <ul> 
      <li> 
        <strong>Header & Navigation:</strong> Includes brand/logo and 
        navigation links with responsive collapse menu. 
      </li> 
      <li> 
        <strong>Hero Section:</strong> Large welcoming banner with title and 
        supporting text. 
      </li> 
      <li> 
        <strong>Grid System:</strong> Multiple rows and columns to showcase 
        responsive design. 
      </li> 
    </ul> 
  </section> 

  {/* Main Sections */} 
  <section className="fade-in"> 
    <h2>🔹 Main Sections</h2> 
    <ul> 
      <li> 
        <strong>Cards:</strong> Highlight features or services with images, 
        titles, and text. 
      </li> 
      <li> 
        <strong>Forms:</strong> Interactive input fields, buttons, and 
        validation. 
      </li> 
      <li> 
        <strong>Tables:</strong> Structured data presentation using Bootstrap 
        styling. 
      </li> 
      <li> 
        <strong>Buttons & Utilities:</strong> Various styled buttons, spacing, 
        and typography classes. 
      </li> 
      <li> 
        <strong>Responsive Components:</strong> Elements that adapt seamlessly 
        to different screen sizes. 
      </li> 
    </ul> 
  </section> 

  {/* Suggested Description */} 
  <section className="fade-in"> 
    <h2>🔹 Suggested English Description</h2> 
    <p> 
      This Bootstrap project is a responsive demo site that showcases the power 
      of Bootstrap’s grid system, components, and utilities. It combines 
      interactive elements like forms, tables, and cards to deliver a modern, 
      mobile-friendly experience while demonstrating clean design and 
      professional structure. 
    </p> 
  </section> 

  {/* Back Button */} 
  <div className="back-btn fade-in"> 
    <Link to="/">⬅️ Back to the main page</Link> 
  </div> 
</div>

  );
}

export default Bootstrap;

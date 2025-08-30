



import { Link } from "react-router-dom";
import "./more.css";

function Khaled() {
  return (
      <div className="more-page">
  <h1 className="fade-in">Khaled Ahmed – Static Dashboard</h1>

  {/* Overall Structure */}
  <section className="fade-in">
    <h2>🔹 Overall Structure</h2>
    <ul>
      <li>
        The “Khaled Ahmed” page is a <strong>static dashboard-style web layout</strong> 
        that demonstrates the structure and appearance of an admin panel or control center. 
      </li>
      <li>
        The interface is divided into multiple sections that showcase typical dashboard elements 
        such as <strong>statistics, updates, tasks, and uploads</strong>. 
      </li>
      <li>
        Despite its polished appearance, it functions purely as a <strong>static demo</strong> 
        with no interactive logic or data processing. 
      </li>
      <li>
        At the top, there is a clean <strong>navigation bar</strong> that sets a professional tone 
        and categorizes content across the dashboard. 
      </li>
    </ul>
  </section>

  {/* Statistics & Content Panels */}
  <section className="fade-in">
    <h2>🔹 Statistics & Content Panels</h2>
    <ul>
      <li>
        <strong>Statistics Section:</strong> highlights numerical summaries such as Projects Completed, 
        Total Earnings, Tickets Handled, and Tasks in Progress — styled as analytic cards with icons. 
      </li>
      <li>
        <strong>Latest News / Updates:</strong> placeholder announcements. 
      </li>
      <li>
        <strong>Latest Tasks:</strong> a to-do style list with items that could be marked or removed. 
      </li>
      <li>
        <strong>Top Search Items:</strong> a ranked list showing popular keywords. 
      </li>
      <li>
        <strong>Latest Uploads:</strong> a file list with size and date details. 
      </li>
    </ul>
  </section>

  {/* Style and Appearance */}
  <section className="fade-in">
    <h2>🔹 Style and Appearance</h2>
    <ul>
      <li>The design is modern, minimal, and highly organized.</li>
      <li>
        Content is displayed in <strong>cards, grids, and side panels</strong> with consistent spacing and typography.
      </li>
      <li>
        It strongly resembles real dashboards but exists only as a static template. 
      </li>
    </ul>
  </section>

  {/* Summary */}
  <section className="fade-in">
    <h2>🔹 Summary</h2>
    <p>
      The <strong>“Khaled Ahmed”</strong> page is essentially a UI mockup of a dashboard: 
      visually impressive, structured, and professional, but without any backend functionality 
      or dynamic features. It demonstrates layout and design principles rather than serving 
      as a working application. 
    </p>
  </section>

  {/* Back Button */}
  <div className="back-btn fade-in">
    <Link to="/">⬅️ Back to the main page</Link>
  </div>
</div>

  );
}

export default Khaled;

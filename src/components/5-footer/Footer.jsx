

import './Footer.css'

const Footer = () => {
  return (
  <footer id='footer' className="flex">
      <ul className="flex">
        <li>
          <a href="#about">About</a>
        </li>
        <li>
          <a href="#project">Projects</a>
        </li>
          <li>
            <a href="#skills">Skills</a>
          </li>
        <li>
          <a href="#contact">Contact</a>
        </li>
        <li>
          <a href="#footer">Footer</a>
        </li>
      </ul>

      <p>© 2025 Spencer Sharp. All rights reserved.</p>
    </footer>
  );
};


export default Footer;
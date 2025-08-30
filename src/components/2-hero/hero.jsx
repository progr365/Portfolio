import Lottie from "lottie-react";
import "./hero.css";
import devAnimation from "../../animation/developer.json";
import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <section id="about" className="hero flex">
      <div className="left ">
        <div className="parent-avter flex">
          <img src="./ka.png" className="avtar" alt="" />
          <div className="icon-verified"></div>
        </div>
        <h1 className="title">Front End Developer </h1>
        <p className="subtitle">
          I am Khaled, a website developer with plans to become full stack
          developer whatever I want. I will also work on myself, develop myself,
          and make people benefit from me. Have a nice time on the site. Bye.
        </p>

        <div className="icons flex">
          {/* هنا بدل a خليتها Link توديك للـ error */}
          <Link to="/error" className="icon icon-twitter"></Link>
          <a
            href="https://www.instagram.com/khaledahmed8971/reels/"
            target="_blank"
            className="icon icon-instagram"
          ></a>
          <a
            href="https://github.com/progr365"
            target="_blank"
            className="icon icon-github"
          ></a>
          <a
            href="https://www.linkedin.com/in/khaled-ahmed-925a2636a/"
            target="_blank"
            className="icon icon-linkedin"
          ></a>
          <a
            href="https://www.facebook.com/khaled.ahmed.992559?locale=ar_AR"
            target="_blank"
            className="icon icon-facebook-square"
          ></a>
        </div>
      </div>
      <div className="right animation ">
        <Lottie className="contact" animationData={devAnimation} />
      </div>
    </section>
  );
};

export default Hero;

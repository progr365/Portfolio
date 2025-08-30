import { Link } from "react-router-dom";
import "./error.css";
import errorAnimation from "../../animation/error.json";
import Lottie from "lottie-react";

function Error() {
  return (
      <div className=" error-page">
       
        <div className="error-box">
        <Lottie className="error-animation" animationData={errorAnimation} loop={true} />
        <h1 className="error-title">🚧 Page under construction🚧</h1>
        <p className="error-subtitle">I haven't uploaded this project to any hosting yet, you can wait for the new update👨‍💻</p>
        <Link to="/" className="error-btn">⬅️  Back to the main page</Link>
      </div>
    </div>
  );
}

export default Error;

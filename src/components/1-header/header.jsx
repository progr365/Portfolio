import { useEffect, useState } from "react";
import "./header.css";
import { use } from "react";

const Header = () => {
  const [showModal, setshowModal] = useState(false);
  const [them, setthem] = useState(localStorage.getItem("currentmode") ?? "dark" );
  const [sun, setsun] = useState("icon-moon-o")

  useEffect (() => {
    if(them === "light") {
      document.body.classList.remove("dark")
      document.body.classList.add("light")
    } else {
      document.body.classList.remove("light")
        document.body.classList.add("dark")
    }
  }, [them])
  return (
    <header className="  flex">
      <button onClick={() => {
        setshowModal(true)
      }} className="menu icon-menu flex">    </button>
      <div />

      <nav>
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
      </nav>

      <button onClick={()=> {
         localStorage.setItem("currentmode", them === "dark"? "light" : "dark")

   

         setthem(localStorage.getItem("currentmode"))
        }}   className="mode flex">
       {them === "dark" ? (
        <span className="icon-moon-o"></span>
       ) : (
        <span className="icon-sun"></span>
       )}
      </button>

      {showModal && (
        <div className="fixed">
          <ul className="modal ">
            <li >
              <button className="icon-cross" onClick={() => {
                setshowModal(false)
              }} />   
              
             
              
           
            </li>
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
        </div>
      )}
    </header>
  );
};

export default Header;
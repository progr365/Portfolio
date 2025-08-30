import React, { useState } from "react";
import "./Main.css";
import { myProjects } from "./myProject";
import { AnimatePresence, motion } from "framer-motion";
import { Link } from "react-router-dom";

const Main = () => {
  const [active, setActive] = useState("all");
  const [arr, setArr] = useState(myProjects);

  const handelClic = (buttonCategory) => {
    setActive(buttonCategory);
    if (buttonCategory === "all") {
      setArr(myProjects);
    } else {
      const newArr = myProjects.filter(
        (item) => item.category === buttonCategory
      );
      setArr(newArr);
    }
  };

  return (
    <main className="flex" id="project">
      {/* Filter Buttons */}
      <section className="left flex">
        <button
          onClick={() => handelClic("all")}
          className={active === "all" ? "active" : null}
        >
          All Projects
        </button>
        <button
          onClick={() => handelClic("css")}
          className={active === "css" ? "active" : null}
        >
          HTML & CSS
        </button>
        <button
          onClick={() => handelClic("react")}
          className={active === "react" ? "active" : null}
        >
          React
        </button>
        <button
          onClick={() => handelClic("javascript")}
          className={active === "javascript" ? "active" : null}
        >
          JavaScript
        </button>
        <button
          onClick={() => handelClic("sass")}
          className={active === "sass" ? "active" : null}
        >
          Sass
        </button>
        <button
          onClick={() => handelClic("bootstrab")}
          className={active === "bootstrab" ? "active" : null}
        >
          Bootstrap
        </button>
      </section>

      {/* Projects */}
      <section className="flex right">
        <AnimatePresence>
          {arr.map((item) => {
            return (
              <motion.article
                layout
                initial={{ transform: "scale(0)" }}
                animate={{ transform: "scale(1)" }}
                transition={{ type: "spring", damping: 8, stiffness: 50 }}
                key={item.id} // ✅ مفتاح فريد
                className="card"
              >
                <img width={266} height={200} src={item.imgPath} alt={item.projectTitle} />

                <div style={{ width: "266px" }} className="box">
                  <h1 className="title">{item.projectTitle} </h1>
                  {item.desc && <p className="subtitle">{item.desc}</p>}

                  <div className="flex icons">
                    <div style={{ gap: "11px" }} className="flex">
                      {item.herf && (
                        <Link to={item.herf} className="icon-link"></Link>
                      )}
                      {item.github && (
                        <Link to={item.github} className="icon-github"></Link>
                      )}
                    </div>

                    {item.more && (
                      <Link className="link flex" to={item.more}>
                        more
                        <span
                          style={{ alignSelf: "end" }}
                          className="icon-arrow_forward"
                        ></span>
                      </Link>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </AnimatePresence>
      </section>
    </main>
  );
};

export default Main;

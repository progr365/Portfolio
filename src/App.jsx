import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Header from "./components/1-header/header";
import Hero from "./components/2-hero/hero";
import Main from "./components/3-main/Main";
import Contact from "./components/4-contact/Contact";
import Footer from "./components/5-footer/Footer";
import Error from "./components/error/error";
import More from "./components/1-more/1-more";
import Kasper from "./components/2-more/2-more";
import Khaled from "./components/3-more/3-more";
import Spacial from "./components/4-more/4-more";
import Responsive from "./components/7-more/7-more";
import Calculator from "./components/8-more/8-more";
import Quiz from "./components/9-more/9-more";
import Tictactoc from "./components/10-more/10-more";
import Todolist from "./components/11-more/11-more";
import Sass from "./components/5-more/5-more";
import Bootstrap from "./components/6-more/6-more";
import PortfolioPage from "./components/0-more/0-more";
import Skills from "./components/skills/skill";


// Layout للصفحات العادية
function MainLayout({ children }) {
  return (
    <div id="up" className="container">
      <Header />
      {children}
      <Footer />
    </div>
  );
}

function App() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShow(window.scrollY > 300);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <BrowserRouter>
      <Routes>
        {/* الصفحات العادية */}
        <Route
          path="/"
          element={
            <MainLayout>
              <Hero />
              <div className="divider" />
              <Main />
              <div className="divider" />
              <Skills/>
              <div className="divider" />
              <Contact />
              <div className="divider" />

              {/* زرار الطلوع لفوق */}
              <a
                style={{ opacity: show ? 1 : 0, transition: "1s" }}
                href="#up"
              >
                <button className="icon-keyboard_arrow_up"></button>
              </a>
            </MainLayout>
          }
        />

        {/* صفحة الخطأ مستقلة */}
        <Route path="/error" element={<Error />} />
        <Route path="/0-more" element={<PortfolioPage/>}/>
        <Route path="/1-more" element={<More/>}/>
        <Route path="/2-more" element={<Kasper/>}/>
        <Route path="/3-more" element={<Khaled/>}/>
        <Route path="/4-more" element={<Spacial/>}/>
        <Route path="/5-more" element={<Sass/>}/>
        <Route path="/6-more" element={<Bootstrap/>}/>
        <Route path="/7-more" element={<Responsive/>}/>
        <Route path="/8-more" element={<Calculator/>}/>
        <Route path="/9-more" element={<Quiz/>}/>
        <Route path="/10-more" element={<Tictactoc/>}/>
        <Route path="/11-more" element={<Todolist/>}/>

      </Routes>
    </BrowserRouter>
  );
}

export default App;

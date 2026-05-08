import { Link } from "react-router-dom";
import logo from "../assets/Logo-mawazine.png";
import profile from "../assets/profile-icon.png";
import backgtrund from "../assets/img1.jpg";
import "../App.css";
import { FaSearch } from "react-icons/fa";

export const Navbar = () => {
  return (
    <div className="Navbar">
      <div className="left">
        <div className="img">
          <img src={logo} alt="logo" />
        </div>
      </div>
      <div className="links">
        <nav className="nav">
          <Link to="/">HOME</Link>
          <Link to="/">PROGRAM</Link>
          <Link to="/">MY PLANNING</Link>
          <Link to="/">MUSICAL PASSPORT</Link>
        </nav>
      </div>
=      <div className="right">
        <div className="button">
          <button>
            <FaSearch />
            Search
          </button>
        </div>
        <div className="button-two">
          <button>GET PASS</button>
        </div>
         <div className="img-profile">
          <img src={profile} alt="profile" />
        </div>
        <div className="DATE">
         <p> DATE
             JUNE 24,2026
          </p>
        </div>
        <div className="buttons">
       <button className="btnx-one">
         ADD TO MY PLANNING
       </button>
        <button className="btn-two">
         I WAS THERE
      </button>
            <h1 className="title">MAWAZINE FESTIVAL</h1>
      </div>
      </div>
    </div>
  );
};
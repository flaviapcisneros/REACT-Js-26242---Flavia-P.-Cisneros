import { Link } from "react-router-dom";
import logo from "../../assets/logo.png";
import { Nav } from "../Nav/Nav";
import "./Header.css";

export const Header = () => {
  return (
    <header>
      <div className="logo-container">
        <Link to={"/"}>
          <img src={logo} alt="logo.png" />
          <span>Kitsune Store</span>
        </Link>
      </div>
      <Nav />
    </header>
  );
};

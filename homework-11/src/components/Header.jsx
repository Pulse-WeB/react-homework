import { NavLink } from "react-router-dom";

function Header() {
  return (
    <header>
      <nav>
        <NavLink to="/">Home</NavLink>
        <NavLink to="/articles">Articles</NavLink>
      </nav>
    </header>
  );
}
export default Header;

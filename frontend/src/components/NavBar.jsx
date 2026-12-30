import { NavLink } from "react-router";

function NavBar() {
  return (
    <nav className="archive-nav">
      <NavLink to="/" >
        Home
      </NavLink>
      <NavLink to="/bosses" >
        Bosses
      </NavLink>
    </nav>
  );
}

export default NavBar;
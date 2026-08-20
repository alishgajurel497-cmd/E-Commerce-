import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav>
      <h2>ShopZone</h2>

      <div>
        <NavLink to="/">Home</NavLink>
        {" | "}
        <NavLink to="/products">Products</NavLink>
      </div>
    </nav>
  );
}

export default Navbar;
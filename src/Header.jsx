import { NavLink } from "react-router";

export default function Header() {
  return (
    <header>
        <h1>Header</h1>
      <nav>
        <NavLink to="/home">Home</NavLink>
        <NavLink to="/account">Account</NavLink>
        <NavLink to="/log">Log In</NavLink>
        <NavLink to="/log">Log Out</NavLink>
      </nav>
    </header>
  )
}

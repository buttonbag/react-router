import { NavLink, useNavigate } from "react-router";

export default function Header({token, setToken}) {
  const navigate = useNavigate();

  const logOut = () => {
    setToken(null);
    localStorage.removeItem("token");
    navigate("/");
  }

  return (
    <header>
        <h1>Header</h1>
      <nav>
        <NavLink to="/">Home</NavLink>
        { token && <NavLink to="/account">Account</NavLink> }
        { token ? 
        <button onClick={logOut}>Log Out</button> :
        <NavLink to="/login">Log In</NavLink> }
      </nav>
    </header>
  )
}

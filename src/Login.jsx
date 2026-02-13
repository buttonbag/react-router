import { useNavigate } from "react-router";
import { API } from "./api";

export default function Login({ setToken }) {
  const navigate = useNavigate();

  const logInUser = async(formData) => {

    const emailInput = formData.get("username");
    const passwordInput = formData.get("password");

    const response = await fetch(API + "/api/v1/auth/login", {
      method: "POST",
      headers: {"Content-Type":"application/json"},
      body: JSON.stringify({
        email: emailInput,
        password: passwordInput
      })
    });
    
    
    const tokenObj = await response.json();
    setToken(tokenObj.access_token);
    localStorage.setItem('token', tokenObj.access_token);

    navigate("/");
  }

  return (
    <section className="login">
      <h1>Login</h1>
      <form action={logInUser}>
        <label for="username">username</label><input name="username" type="text"></input><br />
        <label for="password">password</label><input name="password" type="text"></input><br />
        <button>Log In</button>
      </form>
    </section>
  )
}


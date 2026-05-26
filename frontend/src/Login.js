import axios from "axios";
import { useState } from "react";

function Login() {
  const [data, setData] = useState({
    email: "",
    password: ""
  });

  const login = async () => {
    try {
      const response = await axios.post(
        "http://localhost:5001/login",
        data
      );

      alert(response.data.message);

    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div>
      <h1>Login</h1>

      <input
        placeholder="Email"
        onChange={(e) =>
          setData({ ...data, email: e.target.value })
        }
      />

      <br /><br />

      <input
        type="password"
        placeholder="Password"
        onChange={(e) =>
          setData({ ...data, password: e.target.value })
        }
      />

      <br /><br />

      <button onClick={login}>
        Login
      </button>
    </div>
  );
}

export default Login;
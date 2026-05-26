import axios from "axios";
import { useState } from "react";

function Register() {
  const [data, setData] = useState({
    name: "",
    email: "",
    password: ""
  });

  const register = async () => {
    try {

      const response = await axios.post(
        "http://localhost:5001/register",
        data
      );

      alert(response.data.message);

    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div>
      <h1>Register</h1>

      <input
        placeholder="Name"
        onChange={(e) =>
          setData({
            ...data,
            name: e.target.value
          })
        }
      />

      <br /><br />

      <input
        placeholder="Email"
        onChange={(e) =>
          setData({
            ...data,
            email: e.target.value
          })
        }
      />

      <br /><br />

      <input
        type="password"
        placeholder="Password"
        onChange={(e) =>
          setData({
            ...data,
            password: e.target.value
          })
        }
      />

      <br /><br />

      <button onClick={register}>
        Register
      </button>

    </div>
  );
}

export default Register;
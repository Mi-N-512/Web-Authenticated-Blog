import { useState } from "react";
import axios from "../api";
import { useNavigate } from "react-router-dom";

const Login = () => {
    const [name, setName] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    const handlesLogin = (e) => {
        e.preventDefault();
        axios
            .post("/login", {
                name,
                password,
            })
            .then(response => {
                const token = response.data.token;
                localStorage.setItem("token", token);
                alert("Welome " + name);
                navigate("/blogs");
            })
            .catch((error) => {
                console.error('Login failed.', error);
                alert("Something went wrong.");
            });
    }
    return (
        <form onSubmit={handlesLogin}>
            <div>
                <label>Name:</label>
                <input type="text" value={name} onChange={(e) => setName(e.target.value)} />
            </div>
            <div>
                <label>Password:</label>
                <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
            </div>
            <div>
                <button type="submit">Login</button>
            </div>
        </form>
    );
}

export default Login
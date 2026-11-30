import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../../services/api";

import "./Login.css";

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [erro, setErro] = useState("");

  async function entrar(event) {
    event.preventDefault();
    setErro("");

    try {
      const response = await api.post("/auth/login", { email, password });

      localStorage.setItem("pedeai_token", response.data.token);
      localStorage.setItem("pedeai_user", JSON.stringify(response.data.user));

      if (response.data.user.role === "comerciante") {
        navigate("/comerciante");
      } else {
        navigate("/catalogo");
      }
    } catch (err) {
      setErro(err.response?.data?.erro || "E-mail ou senha inválidos.");
    }
  }

  return (
    <div className="login">
      <div className="login-content">
        <div className="login-logo">
          <div className="login-icon">🍴</div>

          <h1>
            PEDE
            <br />
            AÍ
          </h1>
        </div>

        <h2>ENTRAR</h2>

        {erro && <p style={{ color: "#ff4d4f", marginBottom: "10px", fontSize: "14px" }}>{erro}</p>}

        <form className="login-form" onSubmit={entrar}>
          <input
            type="email"
            placeholder="E-mail"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Senha"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit">ENTRAR</button>
        </form>

        <p className="login-register">Ainda não possui uma conta?</p>

        <Link to="/cadastro" className="login-link">
          CRIAR CONTA
        </Link>
      </div>
    </div>
  );
}

export default Login;
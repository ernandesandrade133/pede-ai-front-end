import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../../services/api";

import "./Cadastro.css";

function Cadastro() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [role, setRole] = useState("cliente");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [erro, setErro] = useState("");

  async function handleCadastro(event) {
    event.preventDefault();
    setErro("");

    if (password !== confirmPassword) {
      setErro("As senhas não coincidem.");
      return;
    }

    try {
      const response = await api.post("/auth/register", {
        name,
        email,
        phone,
        password,
        role,
      });

      localStorage.setItem("pedeai_token", response.data.token);
      localStorage.setItem("pedeai_user", JSON.stringify(response.data.user));

      if (response.data.user.role === "comerciante") {
        navigate("/comerciante");
      } else {
        navigate("/catalogo");
      }
    } catch (err) {
      setErro(err.response?.data?.erro || "Erro ao criar conta.");
    }
  }

  return (
    <div className="cadastro">
      <div className="cadastro-content">
        <div className="cadastro-logo">
          <div className="cadastro-icon">🍴</div>

          <h1>
            PEDE
            <br />
            AÍ
          </h1>
        </div>

        <h2>CRIAR CONTA</h2>

        {erro && <p style={{ color: "#ff4d4f", marginBottom: "10px", fontSize: "14px" }}>{erro}</p>}

        <form className="cadastro-form" onSubmit={handleCadastro}>
          <input
            type="text"
            placeholder="Nome completo"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <input
            type="email"
            placeholder="E-mail"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="tel"
            placeholder="Telefone"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            required
          />

          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            style={{
              padding: "12px",
              borderRadius: "8px",
              border: "1px solid #ccc",
              marginBottom: "10px",
              width: "100%",
            }}
          >
            <option value="cliente">Sou Cliente</option>
            <option value="comerciante">Sou Comerciante</option>
          </select>

          <input
            type="password"
            placeholder="Senha"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Confirmar senha"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
          />

          <button type="submit">CRIAR CONTA</button>
        </form>

        <p className="cadastro-login-text">Já possui uma conta?</p>

        <Link to="/login" className="cadastro-login-link">
          ENTRAR
        </Link>
      </div>
    </div>
  );
}

export default Cadastro;
import { Link } from "react-router-dom";

import "./Cadastro.css";

function Cadastro() {
  return (
    <div className="cadastro">
      <div className="cadastro-content">

        <div className="cadastro-logo">
          <div className="cadastro-icon">🍴</div>

          <h1>
            PEDE<br />
            AÍ
          </h1>
        </div>

        <h2>CRIAR CONTA</h2>

        <form className="cadastro-form">

          <input
            type="text"
            placeholder="Nome completo"
          />

          <input
            type="email"
            placeholder="E-mail"
          />

          <input
            type="tel"
            placeholder="Telefone"
          />

          <input
            type="password"
            placeholder="Senha"
          />

          <input
            type="password"
            placeholder="Confirmar senha"
          />

          <button type="submit">
            CRIAR CONTA
          </button>

        </form>

        <p className="cadastro-login-text">
          Já possui uma conta?
        </p>

        <Link to="/login" className="cadastro-login-link">
          ENTRAR
        </Link>

      </div>
    </div>
  );
}

export default Cadastro;
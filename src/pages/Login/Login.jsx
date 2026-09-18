import { Link, useNavigate } from "react-router-dom";

import "./Login.css";

function Login() {
  const navigate = useNavigate();

  function entrar(event) {
    event.preventDefault();

    navigate("/catalogo");
  }

  return (
    <div className="login">
      <div className="login-content">

        <div className="login-logo">

          <div className="login-icon">
            🍴
          </div>

          <h1>
            PEDE<br />
            AÍ
          </h1>

        </div>

        <h2>
          ENTRAR
        </h2>

        <form
          className="login-form"
          onSubmit={entrar}
        >

          <input
            type="email"
            placeholder="E-mail"
          />

          <input
            type="password"
            placeholder="Senha"
          />

          <button type="submit">
            ENTRAR
          </button>

        </form>

        <p className="login-register">
          Ainda não possui uma conta?
        </p>

        <Link
          to="/cadastro"
          className="login-link"
        >
          CRIAR CONTA
        </Link>

      </div>
    </div>
  );
}

export default Login;
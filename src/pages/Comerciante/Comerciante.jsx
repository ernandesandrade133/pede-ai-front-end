import { Link } from "react-router-dom";

import "./Comerciante.css";

function Comerciante() {
  return (
    <div className="comerciante">
      <div className="comerciante-content">

        <header className="comerciante-header">

          <div>
            <p className="comerciante-welcome">
              Bem-vindo!
            </p>

            <h1>
              Área do Parceiro
            </h1>
          </div>

          <div className="comerciante-icon">
            🍴
          </div>

        </header>

        <section className="comerciante-card">

          <h2>
            Meu estabelecimento
          </h2>

          <p>
            Gerencie seus produtos e seu cardápio
            através do Pede Aí.
          </p>

        </section>

        <section className="comerciante-menu">

          <Link
            to="/produtos"
            className="comerciante-option"
          >
            <span className="option-icon">
              📦
            </span>

            <span className="option-text">

              <strong>
                Meus Produtos
              </strong>

              <small>
                Cadastrar e gerenciar produtos
              </small>

            </span>

            <span className="option-arrow">
              ›
            </span>
          </Link>

          <Link
            to="/cardapio"
            className="comerciante-option"
          >
            <span className="option-icon">
              📋
            </span>

            <span className="option-text">

              <strong>
                Meu Cardápio
              </strong>

              <small>
                Organizar produtos e categorias
              </small>

            </span>

            <span className="option-arrow">
              ›
            </span>
          </Link>

        </section>

        <button className="comerciante-logout">
          SAIR
        </button>

      </div>
    </div>
  );
}

export default Comerciante;
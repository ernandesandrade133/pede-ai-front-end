import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../../services/api";

import "./Comerciante.css";

function Comerciante() {
  const navigate = useNavigate();
  const [store, setStore] = useState(null);

  useEffect(() => {
    async function carregarLoja() {
      try {
        const res = await api.get("/stores/me");
        setStore(res.data);
      } catch (err) {
        if (err.response?.status === 404) {
          const user = JSON.parse(localStorage.getItem("pedeai_user") || "{}");
          const novaLoja = await api.post("/stores", {
            name: user.name ? `Loja de ${user.name}` : "Meu Estabelecimento",
            category: "Lanches",
            description: "Lanches, bebidas e muito mais",
            address: "Centro",
          });
          setStore(novaLoja.data);
        }
      }
    }
    carregarLoja();
  }, []);

  function sair() {
    localStorage.removeItem("pedeai_token");
    localStorage.removeItem("pedeai_user");
    navigate("/login");
  }

  return (
    <div className="comerciante">
      <div className="comerciante-content">
        <header className="comerciante-header">
          <div>
            <p className="comerciante-welcome">Bem-vindo!</p>
            <h1>Área do Parceiro</h1>
          </div>

          <div className="comerciante-icon">🍴</div>
        </header>

        <section className="comerciante-card">
          <h2>{store ? store.name : "Meu estabelecimento"}</h2>

          <p>
            Gerencie seus produtos e seu cardápio através do Pede Aí.
          </p>
        </section>

        <section className="comerciante-menu">
          <Link to="/produtos" className="comerciante-option">
            <span className="option-icon">📦</span>

            <span className="option-text">
              <strong>Meus Produtos</strong>
              <small>Cadastrar e gerenciar produtos</small>
            </span>

            <span className="option-arrow">›</span>
          </Link>

          <Link to="/cardapio" className="comerciante-option">
            <span className="option-icon">📋</span>

            <span className="option-text">
              <strong>Meu Cardápio</strong>
              <small>Organizar produtos e categorias</small>
            </span>

            <span className="option-arrow">›</span>
          </Link>
        </section>

        <button className="comerciante-logout" onClick={sair}>
          SAIR
        </button>
      </div>
    </div>
  );
}

export default Comerciante;
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../services/api";

import "./Estabelecimento.css";

function Estabelecimento() {
  const [store, setStore] = useState(null);
  const [produtos, setProdutos] = useState([]);

  useEffect(() => {
    async function carregarDados() {
      try {
        const resStores = await api.get("/stores");
        if (resStores.data.length > 0) {
          const primeiraLoja = resStores.data[0];
          setStore(primeiraLoja);
          setProdutos(primeiraLoja.products || []);
        } else {
          const resCatalog = await api.get("/products/catalog");
          setProdutos(resCatalog.data);
        }
      } catch (err) {
        console.error("Erro ao carregar estabelecimento:", err);
      }
    }
    carregarDados();
  }, []);

  const categorias = [
    ...new Set(produtos.map((produto) => produto.category)),
  ];

  return (
    <div className="estabelecimento">
      <div className="estabelecimento-content">
        <header className="estabelecimento-header">
          <Link to="/catalogo" className="estabelecimento-back">
            ‹
          </Link>

          <div className="estabelecimento-logo">🍔</div>
        </header>

        <section className="estabelecimento-info">
          <div className="estabelecimento-image">🍔</div>

          <h1>{store ? store.name : "Meu Estabelecimento"}</h1>

          <p>{store?.description || "Lanches, bebidas e muito mais"}</p>

          <div className="estabelecimento-rating">⭐ 4,8</div>
        </section>

        <section className="estabelecimento-cardapio">
          <h2>Cardápio</h2>

          {produtos.length === 0 ? (
            <div className="estabelecimento-vazio">
              <div className="estabelecimento-vazio-icon">📦</div>

              <h3>Nenhum produto disponível</h3>

              <p>
                Este estabelecimento ainda não possui produtos cadastrados.
              </p>
            </div>
          ) : (
            <div className="estabelecimento-lista">
              {categorias.map((categoria) => (
                <div className="estabelecimento-categoria" key={categoria}>
                  <h3>{categoria}</h3>

                  <div className="estabelecimento-produtos">
                    {produtos
                      .filter((produto) => produto.category === categoria)
                      .map((produto) => (
                        <div
                          className="estabelecimento-produto"
                          key={produto.id}
                        >
                          <div className="estabelecimento-produto-icon">🍔</div>

                          <div className="estabelecimento-produto-info">
                            <h4>{produto.name}</h4>

                            {produto.description && (
                              <p>{produto.description}</p>
                            )}

                            <strong>
                              R${" "}
                              {Number(produto.price)
                                .toFixed(2)
                                .replace(".", ",")}
                            </strong>
                          </div>
                        </div>
                      ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

export default Estabelecimento;
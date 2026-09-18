import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import "./Estabelecimento.css";

function Estabelecimento() {
  const [produtos, setProdutos] = useState([]);

  useEffect(() => {
    const produtosSalvos = JSON.parse(
      localStorage.getItem("produtos") || "[]"
    );

    setProdutos(produtosSalvos);
  }, []);

  const categorias = [
    ...new Set(produtos.map((produto) => produto.categoria)),
  ];

  return (
    <div className="estabelecimento">
      <div className="estabelecimento-content">

        <header className="estabelecimento-header">

          <Link
            to="/catalogo"
            className="estabelecimento-back"
          >
            ‹
          </Link>

          <div className="estabelecimento-logo">
            🍔
          </div>

        </header>

        <section className="estabelecimento-info">

          <div className="estabelecimento-image">
            🍔
          </div>

          <h1>
            Meu Estabelecimento
          </h1>

          <p>
            Lanches, bebidas e muito mais
          </p>

          <div className="estabelecimento-rating">
            ⭐ 4,8
          </div>

        </section>

        <section className="estabelecimento-cardapio">

          <h2>
            Cardápio
          </h2>

          {produtos.length === 0 ? (

            <div className="estabelecimento-vazio">

              <div className="estabelecimento-vazio-icon">
                📦
              </div>

              <h3>
                Nenhum produto disponível
              </h3>

              <p>
                Este estabelecimento ainda não possui
                produtos cadastrados.
              </p>

            </div>

          ) : (

            <div className="estabelecimento-lista">

              {categorias.map((categoria) => (

                <div
                  className="estabelecimento-categoria"
                  key={categoria}
                >

                  <h3>
                    {categoria}
                  </h3>

                  <div className="estabelecimento-produtos">

                    {produtos
                      .filter(
                        (produto) =>
                          produto.categoria === categoria
                      )
                      .map((produto) => (

                        <div
                          className="estabelecimento-produto"
                          key={produto.id}
                        >

                          <div className="estabelecimento-produto-icon">
                            🍔
                          </div>

                          <div className="estabelecimento-produto-info">

                            <h4>
                              {produto.nome}
                            </h4>

                            {produto.descricao && (
                              <p>
                                {produto.descricao}
                              </p>
                            )}

                            <strong>
                              R$ {Number(produto.preco)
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
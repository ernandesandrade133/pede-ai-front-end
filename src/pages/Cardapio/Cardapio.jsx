import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import "./Cardapio.css";

function Cardapio() {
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
    <div className="cardapio">
      <div className="cardapio-content">

        <header className="cardapio-header">

          <Link
            to="/comerciante"
            className="cardapio-back"
          >
            ‹
          </Link>

          <div>
            <p>Área do Parceiro</p>
            <h1>Meu Cardápio</h1>
          </div>

          <div className="cardapio-icon">
            📋
          </div>

        </header>

        <section className="cardapio-intro">

          <h2>
            Cardápio do estabelecimento
          </h2>

          <p>
            Organize e visualize seus produtos por categoria.
          </p>

        </section>

        {produtos.length === 0 ? (

          <section className="cardapio-vazio">

            <div className="cardapio-vazio-icon">
              📋
            </div>

            <h3>
              Seu cardápio está vazio
            </h3>

            <p>
              Cadastre produtos para começar a montar
              seu cardápio.
            </p>

            <Link
              to="/cadastro-produto"
              className="cardapio-add"
            >
              + ADICIONAR PRODUTO
            </Link>

          </section>

        ) : (

          <section className="cardapio-lista">

            {categorias.map((categoria) => (

              <div
                className="cardapio-categoria"
                key={categoria}
              >

                <h2>
                  {categoria}
                </h2>

                <div className="cardapio-produtos">

                  {produtos
                    .filter(
                      (produto) =>
                        produto.categoria === categoria
                    )
                    .map((produto) => (

                      <div
                        className="cardapio-produto"
                        key={produto.id}
                      >

                        <div className="cardapio-produto-icon">
                          🍔
                        </div>

                        <div className="cardapio-produto-info">

                          <h3>
                            {produto.nome}
                          </h3>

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

          </section>

        )}

      </div>
    </div>
  );
}

export default Cardapio;
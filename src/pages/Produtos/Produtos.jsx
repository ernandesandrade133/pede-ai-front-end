import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import "./Produtos.css";

function Produtos() {
  const [produtos, setProdutos] = useState([]);

  useEffect(() => {
    const produtosSalvos =
      JSON.parse(localStorage.getItem("produtos")) || [];

    setProdutos(produtosSalvos);
  }, []);

  function excluirProduto(id) {
    const confirmar = window.confirm(
      "Deseja realmente excluir este produto?"
    );

    if (!confirmar) {
      return;
    }

    const produtosAtualizados = produtos.filter(
      (produto) => produto.id !== id
    );

    localStorage.setItem(
      "produtos",
      JSON.stringify(produtosAtualizados)
    );

    setProdutos(produtosAtualizados);
  }

  return (
    <div className="produtos">
      <div className="produtos-content">

        <header className="produtos-header">

          <Link
            to="/comerciante"
            className="produtos-back"
          >
            ‹
          </Link>

          <div>
            <p>Área do Parceiro</p>

            <h1>Meus Produtos</h1>
          </div>

          <div className="produtos-icon">
            📦
          </div>

        </header>

        <section className="produtos-top">

          <div>
            <h2>Produtos</h2>

            <p>
              Gerencie os produtos do seu estabelecimento.
            </p>
          </div>

          <Link
            to="/cadastro-produto"
            className="produto-add"
          >
            + ADICIONAR
          </Link>

        </section>

        <section className="produtos-lista">

          {produtos.length === 0 ? (

            <div className="produto-vazio">

              <div className="produto-vazio-icon">
                📦
              </div>

              <h3>
                Nenhum produto cadastrado
              </h3>

              <p>
                Comece adicionando os produtos
                do seu estabelecimento.
              </p>

              <Link
                to="/cadastro-produto"
                className="produto-add-central"
              >
                + ADICIONAR PRODUTO
              </Link>

            </div>

          ) : (

            <div className="produtos-cadastrados">

              {produtos.map((produto) => (

                <div
                  className="produto-card"
                  key={produto.id}
                >

                  <div className="produto-card-icon">
                    🍔
                  </div>

                  <div className="produto-card-info">

                    <h3>
                      {produto.nome}
                    </h3>

                    <span>
                      {produto.categoria}
                    </span>

                    {produto.descricao && (
                      <p>
                        {produto.descricao}
                      </p>
                    )}

                    <strong>
                      R$ {Number(produto.preco).toFixed(2).replace(".", ",")}
                    </strong>

                  </div>

                  <button
                    className="produto-excluir"
                    onClick={() =>
                      excluirProduto(produto.id)
                    }
                  >
                    🗑️
                  </button>

                </div>

              ))}

            </div>

          )}

        </section>

      </div>
    </div>
  );
}

export default Produtos;
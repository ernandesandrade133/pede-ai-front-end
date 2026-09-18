import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";

import "./Catalogo.css";

function Catalogo() {
  const [produtos, setProdutos] = useState([]);

  const [categoriaSelecionada, setCategoriaSelecionada] =
    useState("Todas");

  useEffect(() => {
    const produtosSalvos = JSON.parse(
      localStorage.getItem("produtos") || "[]"
    );

    setProdutos(produtosSalvos);
  }, []);

  const categorias = useMemo(() => {
    const categoriasUnicas = [
      ...new Set(
        produtos.map((produto) => produto.categoria)
      ),
    ];

    return categoriasUnicas;
  }, [produtos]);

  const produtosFiltrados = useMemo(() => {
    if (categoriaSelecionada === "Todas") {
      return produtos;
    }

    return produtos.filter(
      (produto) =>
        produto.categoria === categoriaSelecionada
    );
  }, [produtos, categoriaSelecionada]);

  return (
    <div className="catalogo">
      <div className="catalogo-content">

        <header className="catalogo-header">

          <div>
            <p>Olá! 👋</p>

            <h1>
              O que você está procurando?
            </h1>
          </div>

          <div className="catalogo-logo">
            🍴
          </div>

        </header>

        <section className="catalogo-categorias">

          <h2>
            Categorias
          </h2>

          <div className="categorias-grid">

            <button
              type="button"
              className={`categoria-card ${
                categoriaSelecionada === "Todas"
                  ? "categoria-card-ativa"
                  : ""
              }`}
              onClick={() =>
                setCategoriaSelecionada("Todas")
              }
            >

              <div className="categoria-icon">
                🏪
              </div>

              <span>
                Todas
              </span>

            </button>

            {categorias.length > 0 ? (

              categorias.map((categoria) => (

                <button
                  type="button"
                  className={`categoria-card ${
                    categoriaSelecionada === categoria
                      ? "categoria-card-ativa"
                      : ""
                  }`}
                  key={categoria}
                  onClick={() =>
                    setCategoriaSelecionada(categoria)
                  }
                >

                  <div className="categoria-icon">
                    {categoria === "Pizzas"
                      ? "🍕"
                      : categoria === "Bebidas"
                      ? "🥤"
                      : categoria === "Sobremesas"
                      ? "🍰"
                      : "🍔"}
                  </div>

                  <span>
                    {categoria}
                  </span>

                </button>

              ))

            ) : (

              <>
                <button
                  type="button"
                  className="categoria-card"
                >
                  <div className="categoria-icon">
                    🍔
                  </div>

                  <span>
                    Hambúrgueres
                  </span>
                </button>

                <button
                  type="button"
                  className="categoria-card"
                >
                  <div className="categoria-icon">
                    🍕
                  </div>

                  <span>
                    Pizzas
                  </span>
                </button>

                <button
                  type="button"
                  className="categoria-card"
                >
                  <div className="categoria-icon">
                    🥤
                  </div>

                  <span>
                    Bebidas
                  </span>
                </button>

              </>

            )}

          </div>

        </section>

        <section className="catalogo-estabelecimentos">

          <h2>
            Estabelecimentos
          </h2>

          {produtos.length > 0 ? (

            <Link
              to="/estabelecimento"
              className="estabelecimento-card"
            >

              <div className="estabelecimento-icon">
                🍔
              </div>

              <div className="estabelecimento-info">

                <h3>
                  Meu Estabelecimento
                </h3>

                <p>
                  Lanches, bebidas e muito mais
                </p>

                <span>
                  ⭐ 4,8
                </span>

              </div>

              <span className="estabelecimento-arrow">
                ›
              </span>

            </Link>

          ) : (

            <div className="catalogo-vazio">

              <div className="catalogo-vazio-icon">
                🏪
              </div>

              <h3>
                Nenhum estabelecimento disponível
              </h3>

              <p>
                Os estabelecimentos aparecerão aqui
                quando houver produtos cadastrados.
              </p>

            </div>

          )}

        </section>

        {produtos.length > 0 && (

          <section className="catalogo-produtos">

            <div className="catalogo-produtos-header">

              <div>
                <h2>
                  Produtos
                </h2>

                <p>
                  {categoriaSelecionada === "Todas"
                    ? "Todos os produtos disponíveis"
                    : `Produtos de ${categoriaSelecionada}`}
                </p>
              </div>

            </div>

            <div className="catalogo-produtos-lista">

              {produtosFiltrados.length > 0 ? (

                produtosFiltrados.map((produto) => (

                  <div
                    className="catalogo-produto"
                    key={produto.id}
                  >

                    <div className="catalogo-produto-icon">
                      {produto.categoria === "Pizzas"
                        ? "🍕"
                        : produto.categoria === "Bebidas"
                        ? "🥤"
                        : produto.categoria === "Sobremesas"
                        ? "🍰"
                        : "🍔"}
                    </div>

                    <div className="catalogo-produto-info">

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
                        R$ {Number(produto.preco)
                          .toFixed(2)
                          .replace(".", ",")}
                      </strong>

                    </div>

                  </div>

                ))

              ) : (

                <div className="catalogo-sem-produtos">

                  <p>
                    Nenhum produto encontrado
                    nesta categoria.
                  </p>

                </div>

              )}

            </div>

          </section>

        )}

        <Link
          to="/welcome"
          className="catalogo-voltar"
        >
          VOLTAR
        </Link>

      </div>
    </div>
  );
}

export default Catalogo;
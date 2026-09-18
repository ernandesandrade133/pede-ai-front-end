import { useState } from "react";
import { useNavigate } from "react-router-dom";

import "./CadastroProduto.css";

function CadastroProduto() {
  const navigate = useNavigate();

  const [nome, setNome] = useState("");
  const [descricao, setDescricao] = useState("");
  const [categoria, setCategoria] = useState("");
  const [preco, setPreco] = useState("");

  function cadastrarProduto(event) {
    event.preventDefault();

    if (nome.trim() === "" || categoria === "" || preco === "") {
      alert("Preencha o nome, a categoria e o preço.");
      return;
    }

    const novoProduto = {
      id: Date.now(),
      nome: nome,
      descricao: descricao,
      categoria: categoria,
      preco: preco,
    };

    const produtosExistentes = JSON.parse(
      localStorage.getItem("produtos") || "[]"
    );

    const novaLista = [
      ...produtosExistentes,
      novoProduto,
    ];

    localStorage.setItem(
      "produtos",
      JSON.stringify(novaLista)
    );

    alert("Produto cadastrado com sucesso!");

    navigate("/produtos");
  }

  return (
    <div className="cadastro-produto">
      <div className="cadastro-produto-content">

        <header className="cadastro-produto-header">

          <button
            type="button"
            className="cadastro-produto-back"
            onClick={() => navigate("/produtos")}
          >
            ‹
          </button>

          <div>
            <p>Área do Parceiro</p>
            <h1>Novo Produto</h1>
          </div>

          <div className="cadastro-produto-icon">
            📦
          </div>

        </header>

        <form
          className="produto-form"
          onSubmit={cadastrarProduto}
        >

          <div className="produto-form-group">

            <label htmlFor="nome">
              Nome do produto
            </label>

            <input
              id="nome"
              type="text"
              placeholder="Ex.: Hambúrguer artesanal"
              value={nome}
              onChange={(event) =>
                setNome(event.target.value)
              }
            />

          </div>

          <div className="produto-form-group">

            <label htmlFor="descricao">
              Descrição
            </label>

            <textarea
              id="descricao"
              placeholder="Descreva o produto..."
              rows="4"
              value={descricao}
              onChange={(event) =>
                setDescricao(event.target.value)
              }
            />

          </div>

          <div className="produto-form-group">

            <label htmlFor="categoria">
              Categoria
            </label>

            <select
              id="categoria"
              value={categoria}
              onChange={(event) =>
                setCategoria(event.target.value)
              }
            >
              <option value="">
                Selecione uma categoria
              </option>

              <option value="Hambúrgueres">
                Hambúrgueres
              </option>

              <option value="Pizzas">
                Pizzas
              </option>

              <option value="Lanches">
                Lanches
              </option>

              <option value="Bebidas">
                Bebidas
              </option>

              <option value="Sobremesas">
                Sobremesas
              </option>
            </select>

          </div>

          <div className="produto-form-group">

            <label htmlFor="preco">
              Preço
            </label>

            <input
              id="preco"
              type="number"
              step="0.01"
              min="0"
              placeholder="Ex.: 25,00"
              value={preco}
              onChange={(event) =>
                setPreco(event.target.value)
              }
            />

          </div>

          <button
            type="submit"
            className="produto-submit"
          >
            CADASTRAR PRODUTO
          </button>

        </form>

      </div>
    </div>
  );
}

export default CadastroProduto;
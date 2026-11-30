tsx
import { useState, type FormEvent } from "react";
import { api } from "../../services/api";

function ChamadoCadastrar() {
  const [descricao, setDescricao] = useState("");

  function enviar(e: FormEvent) {
    e.preventDefault();
    api
      .post("/api/chamado/cadastrar", { descricao })
      .then(() => setDescricao(""));
  }

  return (
    <div>
      <h1>Cadastrar chamado</h1>
      <form onSubmit={enviar}>
        <input
          type="text"
          placeholder="Descrição"
          value={descricao}
          onChange={(e) => setDescricao(e.target.value)}
        />
        <button type="submit">Cadastrar</button>
      </form>
    </div>
  );
}

export default ChamadoCadastrar;
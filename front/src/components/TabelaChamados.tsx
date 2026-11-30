tsx
import { useEffect, useState } from "react";
import { api } from "../services/api";
import type { Chamado } from "../models/Chamado";

interface Props {
  titulo: string;
  rota: string;
}

function TabelaChamados({ titulo, rota }: Props) {
  const [chamados, setChamados] = useState<Chamado[]>([]);

  useEffect(() => {
    api.get<Chamado[]>(rota).then((resposta) => setChamados(resposta.data));
  }, [rota]);

  return (
    <div>
      <h1>{titulo}</h1>
      <table border={1} cellPadding={6}>
        <thead>
          <tr>
            <th>Id</th>
            <th>Descrição</th>
            <th>Criado em</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {chamados.map((c) => (
            <tr key={c.id}>
              <td>{c.id}</td>
              <td>{c.descricao}</td>
              <td>{new Date(c.criadoEm).toLocaleString("pt-BR")}</td>
              <td>{c.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default TabelaChamados;
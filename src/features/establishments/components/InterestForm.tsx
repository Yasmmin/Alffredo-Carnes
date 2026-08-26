import { FormEvent, useState } from "react";
import { Check } from "lucide-react";

export function InterestForm() {
  const [status, setStatus] = useState<"idle" | "success">("idle");

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!event.currentTarget.checkValidity()) return;
    setStatus("success");
    event.currentTarget.reset();
  };

  return (
    <form className="interest-form" onSubmit={submit}>
      <label>
        <span>Nome</span>
        <input name="nome" required placeholder="Seu nome" />
      </label>
      <label>
        <span>Estabelecimento</span>
        <input name="empresa" required placeholder="Nome do estabelecimento" />
      </label>
      <label>
        <span>Telefone ou WhatsApp</span>
        <input name="telefone" required placeholder="(51) 00000-0000" />
      </label>
      <label>
        <span>Tipo de operação</span>
        <select name="tipo" required defaultValue="">
          <option value="" disabled>
            Selecione
          </option>
          <option>Restaurante</option>
          <option>Bar ou pub</option>
          <option>Churrascaria</option>
          <option>Lancheria</option>
          <option>Cozinha industrial ou refeitório</option>
          <option>Outro</option>
        </select>
      </label>
      <label className="full">
        <span>O que você procura?</span>
        <textarea
          name="mensagem"
          rows={4}
          placeholder="Conte sobre os produtos e a frequência de fornecimento."
        />
      </label>
      <button className="button button--wine full" type="submit">
        Enviar interesse
      </button>
      {status === "success" && (
        <p className="form-success full" role="status">
          <Check size={18} /> Interesse registrado nesta demonstração. Para
          atendimento imediato, fale pelo WhatsApp.
        </p>
      )}
    </form>
  );
}


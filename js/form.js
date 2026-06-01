class Contato {
  constructor(nome, sobrenome, email, cpf, telefone, contato, mensagem) {
    this.nome = nome;
    this.sobrenome = sobrenome;
    this.email = email;
    this.cpf = cpf;
    this.telefone = telefone;
    this.contato = contato;
    this.mensagem = mensagem;
  }
}

window.onload = function () {
  const termos = document.getElementById("termos");
  const botao = document.querySelector(".btnEnviar");

  // botão começa desabilitado
  botao.disabled = true;

  // quando marcar o checkbox habilita o botão
  termos.addEventListener("change", function () {
    if (this.checked) {
      botao.disabled = false;
    } else {
      botao.disabled = true;
    }
  });
};

function Post(form) {
  let data = new Contato(
    form.elements.namedItem("nome").value,
    form.elements.namedItem("sobrenome").value,
    form.elements.namedItem("email").value,
    form.elements.namedItem("cpf").value,
    form.elements.namedItem("telefone").value,
    form.elements.namedItem("contato").value,
    form.elements.namedItem("mensagem").value,
  );

  console.log("Dados enviados:");
  console.log(data);

  alert(
    "Obrigado Sr(a) " +
      data.nome +
      ", seus dados foram encaminhados com sucesso.",
  );

  form.reset();

  document.querySelector(".btnEnviar").disabled = true;

  return false;
}

function HabilitarEnvio() {
  let termos = document.getElementById("termos");
  let btnEnviar = document.getElementById("btnEnviar");

  if (termos.checked) {
    btnEnviar.disabled = false;
  } else {
    btnEnviar.disabled = true;
  }
}

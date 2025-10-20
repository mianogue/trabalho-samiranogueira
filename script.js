
const form = document.getElementById("contatoForm");
const mensagemSucesso = document.getElementById("mensagemSucesso");

form.addEventListener("submit", function(event) {
  event.preventDefault(); 

  const nome = document.getElementById("nome").value.trim();
  const email = document.getElementById("email").value.trim();
  const mensagem = document.getElementById("mensagem").value.trim();

  
  if (!nome || !email || !mensagem) {
    alert("Por favor, preencha todos os campos antes de enviar.");
    return;
  }

  
  const emailValido = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (!email.match(emailValido)) {
    alert("Por favor, insira um e-mail válido. Ex: usuario@dominio.com");
    return;
  }

 
  form.reset();
  mensagemSucesso.classList.remove("oculto");

  
  setTimeout(() => {
    mensagemSucesso.classList.add("oculto");
  }, 4000);
});


const temaBtn = document.getElementById("tema-btn");
temaBtn.addEventListener("click", () => {
  document.body.classList.toggle("escuro");

  
  if (document.body.classList.contains("escuro")) {
    temaBtn.textContent = "🌙 Modo escuro";
  } else {
    temaBtn.textContent = "☀️ Modo claro";
  }
});

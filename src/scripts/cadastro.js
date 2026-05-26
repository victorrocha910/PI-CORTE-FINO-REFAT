function mCpf(input) {
  let cpf = input.value;

  cpf = cpf.replace(/\D/g, "");
  cpf = cpf.replace(/(\d{3})(\d)/, "$1.$2");
  cpf = cpf.replace(/(\d{3})(\d)/, "$1.$2");
  cpf = cpf.replace(/(\d{3})(\d{1,2})$/, "$1-$2");

  input.value = cpf;
}

function mTel(input) {
  let tel = input.value;
  tel = tel.replace(/\D/g, "");
  tel = tel.replace(/^(\d{2})(\d)/g, "($1)$2");
  tel = tel.replace(/(\d{5})(\d)/, "$1-$2");
  input.value = tel;
}

function mTelComercial(input) {
  let tel = input.value;
  tel = tel.replace(/\D/g, "");
  tel = tel.replace(/^(\d{2})(\d)/g, "($1)$2");
  tel = tel.replace(/(\d{5})(\d)/, "$1-$2");
  input.value = tel;
}

function mCEP() {
  var cep = event.target.value;
  cep = cep.replace(/\D/g, "");
  cep = cep.replace(/(\d{5})(\d)/, "$1-$2");
  event.target.value = cep;
}

function mNumberResid() {
  var numResidencia = event.target.value;
  numResidencia = numResidencia.replace(/\D/g, "");
  event.target.value = numResidencia;
}

function mRG() {
  let rg = event.target.value;
  rg = rg.replace(/[^0-9xX]/g, "");
  rg = rg.replace(/(\d{2})(\d)/, "$1.$2");
  rg = rg.replace(/(\d{3})(\d)/, "$1.$2");
  rg = rg.replace(/(\d{3})([0-9xX])$/, "$1-$2");
  event.target.value = rg;
}

function validarEmail(input) {
  const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  const msgErro = document.getElementById("msg-email");

  if (!regexEmail.test(input.value)) {
    input.classList.add("erro");

    msgErro.style.display = "block";
    msgErro.textContent = "E-mail inválido";
  } else {
    input.classList.remove("erro");

    msgErro.style.display = "none";
  }
}
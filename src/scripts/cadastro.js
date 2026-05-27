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
function mCNPJ(input) {
  let cnpj = input.value;
  
  cnpj = cnpj.replace(/\D/g, ""); // Remove tudo que não é dígito
  cnpj = cnpj.replace(/^(\d{2})(\d)/, "$1.$2"); // Coloca ponto após os 2 primeiros dígitos
  cnpj = cnpj.replace(/^(\d{2})\.(\d{3})(\d)/, "$1.$2.$3"); // Coloca ponto após os 5 primeiros dígitos
  cnpj = cnpj.replace(/(\d{3})(\d)/, "$1/$2"); // Coloca a barra após os 8 primeiros dígitos
  cnpj = cnpj.replace(/(\d{4})(\d)/, "$1-$2"); // Coloca o hífen antes dos 2 últimos dígitos
  
  input.value = cnpj;
}
function mTexto(input) {
  let texto = input.value;
  
  // Remove números e a maioria dos caracteres especiais, mantendo acentos e espaços
  texto = texto.replace(/[0-9!@#$%^&*()_+=\[\]{};':",./<>?~`|\\-]/g, "");
  
  input.value = texto;
}

function validarEmail(input) {
  const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  const msgErro = document.getElementById("msg-email");

  if (!regexEmail.test(input.value)) {
    input.classList.add("erro");

    msgErro.style.display = "block";
    msgErro.style.color = "red"
    msgErro.style.border = "1px solid black"
    msgErro.textContent = "E-mail inválido!";
  } else {
    input.classList.remove("erro");

    msgErro.style.display = "none";
  }
}
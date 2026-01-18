const peso = document.getElementById("peso");
const altura = document.getElementById("altura");
const button = document.getElementById("button");
const resultado = document.getElementById("resultado");

button.addEventListener("click", function () {
  resultado.className = "";

  // 1. Campos vazios
  if (!peso.value || !altura.value) {
    resultado.innerText = "Preencha todos os campos";
    resultado.classList.add("erro1");
    return;
  }

  // 2. Conversão
  const vpeso = Number(peso.value);
  const valtura = Number(altura.value);

  // 3. Validação numérica
  if (isNaN(vpeso) || isNaN(valtura) || vpeso <= 0 || valtura <= 0) {
    resultado.innerText = "Digite valores válidos";
    resultado.classList.add("erro1");

    return;
  }

  // 4. Cálculo IMC
  const total = vpeso / (valtura * valtura);
  const imc = total.toFixed(1);

  // 5. Classificação
  if (total < 18.5) {
    resultado.innerText = `${imc} Abaixo do peso`;
    resultado.classList.add("aviso");
  } else if (total < 24.9) {
    resultado.innerText = `${imc} Peso normal`;
    resultado.classList.add("aviso");
  } else if (total < 29.9) {
    resultado.innerText = `${imc} Sobrepeso`;
    resultado.classList.add("erro1");
  } else if (total < 34.9) {
    resultado.innerText = `${imc} Obesidade grau 1`;
    resultado.classList.add("erro1");
  } else if (total < 39.9) {
    resultado.innerText = `${imc} Obesidade grau 2`;
    resultado.classList.add("erro1");
  } else {
    resultado.innerHTML = `${imc} Risco elevado à saúde.Procure o seu médico`;
    resultado.classList.add("erro1");
  }

  // 6. Scroll suave
  resultado.scrollIntoView({
    behavior: "smooth",
    block: "start",
  });
});

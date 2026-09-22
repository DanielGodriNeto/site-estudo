const formLogin = document.getElementById("form-login");

if (formLogin) {
  formLogin.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = document.getElementById("email").value;
    const ano = Number(document.getElementById("ano").value);
    const erro = document.getElementById("erro");

    const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    const idade = new Date().getFullYear() - ano;

    if (!emailValido) {
      erro.textContent = "Email inválido";
    } else if (idade < 18) {
      erro.textContent = "Você precisa ter 18 anos ou mais";
    } else {
      window.location.href = "listagem.html";
    }
  });
}

const tabela = document.querySelector("#tabela tbody");

if (tabela) {
  const jogos = [
    { titulo: "Mario Strikers", genero: "Esporte", ano: 2007, nota: 9.2 },
    { titulo: "Mario Kart", genero: "Corrida", ano: 2008, nota: 9.6 },
    { titulo: "Wario Smooth Moves", genero: "Party", ano: 2006, nota: 9.4 },
    { titulo: "Super Mario Galaxy", genero: "Plataforma", ano: 2007, nota: 9.0 },
    { titulo: "Cooking Mama", genero: "Simulação", ano: 2007, nota: 10.0 },
  ];

  tabela.innerHTML = jogos.map(f => `
    <tr>
      <td>${f.titulo}</td>
      <td>${f.genero}</td>
      <td>${f.ano}</td>
      <td>${f.nota}</td>
    </tr>
  `).join("");
}

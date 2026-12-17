const cookies = [
  { nome: "Chocolate", preco: 8.00 },
  { nome: "Red Velvet", preco: 9.00 },
  { nome: "Nutella", preco: 10.00 },
  { nome: "Oreo", preco: 8.50 }
];

function carregarCookies() {
  const container = document.getElementById("cookies");
  container.innerHTML = "";
  
  cookies.forEach(cookie => {
    const div = document.createElement("div");
    div.innerHTML = `
      <h3>${cookie.nome}</h3>
      <p>R$ ${cookie.preco.toFixed(2)}</p>
      <button onclick="adicionar('${cookie.nome}', ${cookie.preco})">Adicionar</button>
    `;
    container.appendChild(div);
  });
}

function adicionar(nome, preco) {
  alert(`${nome} adicionado!`);
}

carregarCookies();

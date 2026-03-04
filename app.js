const funcionarios = [
    { nome: "Ana Silva", cargo: "Desenvolvedora Frontend", salario: 5500 },
    { nome: "Carlos Souza", cargo: "Desenvolvedor Backend", salario: 6200 },
    { nome: "Mariana Lima", cargo: "UX Designer", salario: 4800 },
    { nome: "João Pereira", cargo: "Product Manager", salario: 7500 },
    { nome: "Fernanda Rocha", cargo: "QA Engineer", salario: 4300 }
  ];
  
  const lista = document.getElementById("lista");
  
  funcionarios.forEach(funcionario => {
    lista.innerHTML += `
      <p>
        ${funcionario.nome} trabalha como ${funcionario.cargo} 
        e ganha R$${funcionario.salario.toFixed(2)}
      </p>
    `;
  });

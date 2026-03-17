let contatos = [
  {
    name: "Maxwell Wright",
    phone: "(0191) 719 6495",
    email: "Curabitur.egestas.nunc@nonummyac.co.uk"
  },
  {
    name: "Raja Villarreal",
    phone: "0866 398 2895",
    email: "posuere.vulputate@sed.com"
  },
  {
    name: "Helen Richards",
    phone: "0800 1111",
    email: "libero@convallis.edu"
  }
];

// adicionando novo contato no finaldo array
contatos.push({
  name: "Maisie Haley",
  phone: "0913 531 3030",
  email: "risus.Quisque@urna.ca"
});

// primeiro e último contato
let primeiro = contatos[0]; // é o primeiro contato
let ultimo = contatos[contatos.length - 1];//quantidade de elementos (no caso, 4)

console.log(`${primeiro.name} / ${primeiro.phone} / ${primeiro.email}`);
console.log(`${ultimo.name} / ${ultimo.phone} / ${ultimo.email}`);
class Livro {
    constructor(titulo, autor) {
        this.titulo = titulo;
        this.autor = autor;
    }
}

const biblioteca = [
    new Livro("Dom Casmurro", "Machado de Assis"),
    new Livro("O Alquimista", "Paulo Coelho"),
    new Livro("Memórias Póstumas de Brás Cubas", "Machado de Assis")
];

const container = document.getElementById("lista-livros");

biblioteca.forEach(livro => {
   
    const divLivro = document.createElement("div");
    divLivro.classList.add("livro-item");

  
    const h3 = document.createElement("h3");
    h3.textContent = livro.titulo;

    
    const pAutor = document.createElement("p");
    pAutor.classList.add("info-autor");
    pAutor.textContent = `Autor: ${livro.autor}`;

   
    divLivro.addEventListener("click", () => {
        divLivro.classList.toggle("ativo"); 
    });


    divLivro.appendChild(h3);
    divLivro.appendChild(pAutor);
    container.appendChild(divLivro);
});
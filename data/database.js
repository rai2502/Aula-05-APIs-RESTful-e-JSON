let categorias = [
    { id: 1, nome: "Temaki" },
    { id: 2, nome: "Combinado" },
    { id: 3, nome: "Bebidas" },
    { id: 4, nome: "Sobremesas" }
];

let produtos = [
    { categoriaid: 1, nome: "Temaki Completo", preco: 35.50, descricao: "Temaki com salmão, atum, cream cheese e cebolinha.", imagem: "https://i.pinimg.com/736x/e6/fe/05/e6fe0528ff123b8cf2c9ff504c1db40f.jpg" },
    { categoriaid: 2, nome: "Combinado 20 Peças", preco: 45.00, descricao: "Combinado com 20 peças sortidas.", imagem: "https://i.pinimg.com/1200x/4b/87/2d/4b872d6686df1e4fe675cc843087b977.jpg" },
    { categoriaid: 3, nome: "Refrigerante", preco: 7.50, descricao: "Refrigerante Coca-Cola.", imagem: "https://i.pinimg.com/736x/16/55/fe/1655fea865dc102408d83ca773fa8781.jpg" },
    { categoriaid: 4, nome: "Pudim", preco: 10.00, descricao: "Pudim de leite condensado.", imagem: "https://i.pinimg.com/1200x/cd/e2/2f/cde22f87de022714c90ec943884f06bf.jpg" },
];

module.exports = { categorias, produtos };
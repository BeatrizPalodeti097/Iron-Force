let carrinho = [];
let total = 0;

function adicionarCarrinho(produto, preco) {
    carrinho.push({ nome: produto, preco: preco });
    total += preco;
    atualizarCarrinho();
}

function atualizarCarrinho() {
    const carrinhoElement = document.getElementById('lista-carrinho');
    const totalElement = document.getElementById('total');
    const itemCountElement = document.getElementById('item-count');

    if (carrinho.length > 0) {
        carrinhoElement.innerHTML = carrinho.map(item => `<p>${item.nome} - R$ ${item.preco.toFixed(2)}</p>`).join('');
    } else {
        carrinhoElement.innerHTML = '<p>Seu carrinho está vazio.</p>';
    }

    totalElement.textContent = total.toFixed(2);
    itemCountElement.textContent = carrinho.length;
}

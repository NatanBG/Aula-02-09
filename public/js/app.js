document.addEventListener('DOMContentLoaded', () => {
    // Seleciona a lista usando o seletor específico
    const lista = document.querySelector('.content ul.demo');
    
    if (!lista) return; // Garante que a lista existe

    // Adiciona o evento de clique na lista (delegação de eventos)
    lista.addEventListener('click', (event) => {
        // Encontra o li mais próximo do elemento clicado
        const clickedItem = event.target.closest('li');
        
        if (clickedItem) {
            // Remove a classe selected de todos os itens
            lista.querySelectorAll('li').forEach(item => {
                item.classList.remove('selected');
            });
            
            // Adiciona a classe selected ao item clicado
            clickedItem.classList.add('selected');
        }
    });
});
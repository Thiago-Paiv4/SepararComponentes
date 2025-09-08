import { shoppingList } from "../data.js";

export function createList() {
    const ul = document.createElement('ul');
    ul.classList.add('shopping-list');
    
    shoppingList.forEach((item, index) => {
        const li = document.createElement('li');
        li.classList.add('list-item');
        li.innerHTML = `
            <p>${item.produto} - R$ ${item.valor.toFixed(2)}</p>
            <button data-index="${index}">Excluir</button>
        `;
        ul.appendChild(li);
    });

    return ul;
}
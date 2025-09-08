export function createForm() {
    const form = document.createElement('form');
    form.innerHTML = `
        <div class="form-group">
            <label for="produto">Produto:</label>
            <input type="text" id="produto" placeholder="Nome do produto" required>
        </div>
        <div class="form-group">
            <label for="valor">Valor:</label>
            <input type="number" id="valor" step="0.01" placeholder="Valor do produto" required>
        </div>
    `;
    return form;
}
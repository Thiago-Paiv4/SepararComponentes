export function createButtons() {
    const buttonContainer = document.createElement('div');
    buttonContainer.classList.add('button-container');
    buttonContainer.innerHTML = `
        <button type="button" id="btn-inserir">Inserir</button>
        <button type="button" id="btn-limpar">Limpar</button>
    `;
    return buttonContainer;
}
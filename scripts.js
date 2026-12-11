const form = document.querySelector('.main-div');
const input = document.querySelector('.input-task');
const list = document.querySelector('.task-list');

// Carrega as tarefas salvas no navegador
let tarefas = [];
try {
    tarefas = JSON.parse(localStorage.getItem('tarefas')) || [];
} catch (erro) {
    tarefas = [];
}

function salvar() {
    localStorage.setItem('tarefas', JSON.stringify(tarefas));
}

function mostrarTarefas() {
    list.innerHTML = '';

    tarefas.forEach((tarefa, indice) => {
        const item = document.createElement('li');
        item.className = 'task-item';

        const check = document.createElement('input');
        check.type = 'checkbox';
        check.checked = tarefa.feita;
        check.addEventListener('change', () => {
            tarefa.feita = check.checked;
            salvar();
        });

        const texto = document.createElement('span');
        texto.className = 'task-text';
        texto.textContent = tarefa.texto;

        const excluir = document.createElement('button');
        excluir.className = 'delete-button';
        excluir.textContent = 'Excluir';
        excluir.addEventListener('click', () => {
            tarefas.splice(indice, 1);
            salvar();
            mostrarTarefas();
        });

        item.append(check, texto, excluir);
        list.appendChild(item);
    });
}

form.addEventListener('submit', (evento) => {
    evento.preventDefault(); // não recarrega a página

    const texto = input.value.trim();
    if (texto === '') return;

    tarefas.push({ texto: texto, feita: false });
    salvar();
    mostrarTarefas();
    input.value = '';
    input.focus();
});

mostrarTarefas();

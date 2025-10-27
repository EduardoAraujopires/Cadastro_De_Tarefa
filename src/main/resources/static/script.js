const API_URL = "http://localhost:8080/cadastro";

let filtroAtual = "todas";

const listaTarefas = document.getElementById("taskList");
const btnAdicionar = document.getElementById("btnAdicionar");
const inputTitulo = document.getElementById("titulo");
const inputDescricao = document.getElementById("descricao");
const filtros = document.querySelectorAll(".filter-group button");

// Eventos
btnAdicionar.addEventListener("click", addTask);
filtros.forEach(btn => {
    btn.addEventListener("click", () => setFiltro(btn.dataset.filter, btn));
});

// Funções

// Buscar todas as tarefas e renderizar
async function fetchTasks() {
    try {
        const res = await fetch(API_URL);
        const tasks = await res.json();
        renderTasks(tasks);
    } catch (err) {
        console.error("Erro ao buscar tarefas:", err);
    }
}

// Renderiza tarefas na tabela
function renderTasks(tasks) {
    listaTarefas.innerHTML = "";

    const filtered = tasks.filter(t => {
        if (filtroAtual === "todas") return true;
        return filtroAtual === "pendente" ? !t.concluidas : t.concluidas;
    });

    filtered.forEach(task => {
        const tr = document.createElement("tr");

        tr.innerHTML = `
            <td>${task.id}</td>
            <td>${task.titulo}</td>
            <td>${task.descricao || ''}</td>
            <td class="${task.concluidas ? 'tarefa-concluida' : 'tarefa-pendente'}">
                ${task.concluidas ? 'Concluída' : 'Pendente'}
            </td>
            <td>
                <button class="action-btn complete-btn" onclick="toggleConcluida(${task.id}, ${task.concluidas})">
                    ✅
                </button>
                <button class="action-btn delete-btn" onclick="removerTarefa(${task.id})">
                    🗑
                </button>
            </td>
        `;

        listaTarefas.appendChild(tr);
    });
}

// Atualiza o filtro ativo
function setFiltro(filtro, botao) {
    filtroAtual = filtro;
    filtros.forEach(b => b.classList.remove("active"));
    botao.classList.add("active");
    fetchTasks();
}

// Adiciona nova tarefa
async function addTask() {
    const titulo = inputTitulo.value.trim();
    const descricao = inputDescricao.value.trim();
    if (!titulo) return;

    const novaTarefa = {
        titulo,
        descricao,
        concluidas: false
    };

    try {
        await fetch(API_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(novaTarefa)
        });

        inputTitulo.value = "";
        inputDescricao.value = "";
        fetchTasks();
    } catch (err) {
        console.error("Erro ao adicionar tarefa:", err);
    }
}

// Marca/desmarca tarefa como concluída
async function toggleConcluida(id, statusAtual) {
    try {
        // Busca tarefa completa
        const res = await fetch(`${API_URL}/${id}`);
        const tarefa = await res.json();

        // Atualiza status
        tarefa.concluidas = !statusAtual;

        // Envia para backend
        await fetch(`${API_URL}/${id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(tarefa)
        });

        fetchTasks();
    } catch (err) {
        console.error("Erro ao atualizar tarefa:", err);
    }
}

// Remove tarefa
async function removerTarefa(id) {
    if (!confirm("Tem certeza que deseja excluir esta tarefa?")) return;

    try {
        await fetch(`${API_URL}/${id}`, { method: "DELETE" });
        fetchTasks();
    } catch (err) {
        console.error("Erro ao remover tarefa:", err);
    }
}

// Inicializa
fetchTasks();

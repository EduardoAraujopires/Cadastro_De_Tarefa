const API_URL = "http://localhost:8080/cadastro";

const listaTarefas = document.getElementById("listaTarefas");
const form = document.getElementById("formTarefa");

async function carregarTarefas() {
	const res = await fetch(API_URL);
	const tarefas = await res.json();
	listaTarefas.innerHTML = "";

	tarefas.forEach(tarefa => {
		const li = document.createElement("li");
		li.className = "tarefa";
		if (tarefa.concluida) li.classList.add("concluida");

		li.innerHTML = `
            <span onclick="toggleConcluida(${tarefa.id}, ${tarefa.concluida})">
                <strong>${tarefa.titulo}</strong><br>
                <small>${tarefa.descricao || ""}</small>
            </span>
            <button class="btn-delete" onclick="removerTarefa(${tarefa.id})">X</button>
        `;

		listaTarefas.appendChild(li);
	});
}

form.addEventListener("submit", async (e) => {
	e.preventDefault();

	const novaTarefa = {
		titulo: document.getElementById("titulo").value,
		descricao: document.getElementById("descricao").value,
		concluida: false
	};

	await fetch(API_URL, {
		method: "POST",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify(novaTarefa)
	});

	form.reset();
	carregarTarefas();
});

async function toggleConcluida(id, statusAtual) {
	await fetch(`${API_URL}/${id}`, {
		method: "PUT",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify({ concluida: !statusAtual })
	});
	carregarTarefas();
}

async function removerTarefa(id) {
	await fetch(`${API_URL}/${id}`, {
		method: "DELETE"
	});
	carregarTarefas();
}

// Carrega ao iniciar
carregarTarefas();

const urlApi = "https://crudcrud.com/api/ae8fdd55b6cb43a6bd6f1dcab282a2c7/clientes";

const formulario = document.querySelector('form');
const inputNome = document.getElementById('name');
const inputEmail = document.getElementById('email');
const listaUl = document.querySelector('ul');

// --- 1. BUSCAR CLIENTES (GET) ---
async function buscarClientes() {
    try {
        const resposta = await fetch(urlApi);
        const clientes = await resposta.json();
        renderizarTela(clientes);
    } catch (erro) {
        console.error("Erro ao buscar:", erro);
    }
}

// --- 2. ADICIONAR CLIENTE (POST) ---
formulario.addEventListener('submit', async (evento) => {
    evento.preventDefault(); // Impede a página de recarregar

    const novoCliente = {
        nome: inputNome.value,
        email: inputEmail.value
    };

    try {
        await fetch(urlApi, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(novoCliente)
        });
        
        formulario.reset(); // Limpa os campos
        buscarClientes();   // Atualiza a lista
    } catch (erro) {
        console.error("Erro ao salvar:", erro);
    }
});

// --- 3. EXCLUIR CLIENTE (DELETE) ---
async function excluirCliente(id) {
    try {
        await fetch(`${urlApi}/${id}`, {
            method: 'DELETE'
        });
        buscarClientes(); // Atualiza a lista após deletar
    } catch (erro) {
        console.error("Erro ao deletar:", erro);
    }
}

// --- 4. RENDERIZAR NA TELA ---
function renderizarTela(clientes) {
    listaUl.innerHTML = ''; // Limpa antes de desenhar

    clientes.forEach(cliente => {
        const li = document.createElement('li');
        
        li.innerHTML = `
            <span>${cliente.nome} - ${cliente.email}</span>
            <button class="btnDelete" onclick="excluirCliente('${cliente._id}')">X</button>
        `;
        
        listaUl.appendChild(li);
    });
}

// Iniciar ao carregar a página
buscarClientes();
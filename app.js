let amigos = []; // Lista para armazenar os nomes dos amigos

// Função para deixar só a primeira letra em maiúscula
function capitalizar(nome) {
    return nome.charAt(0).toUpperCase() + nome.slice(1).toLowerCase();
}

// Função para adicionar um amigo à lista
function adicionar() {
    let amigo = document.getElementById('nome-amigo');
    let nome = amigo.value.trim();

    if (nome === '') {
        alert('Informe o nome do amigo!');
        return;
    }

    nome = capitalizar(nome); // Formata o nome

    if (amigos.includes(nome)) {
        alert('Nome já adicionado!');
        return;
    }

    let lista = document.getElementById('lista-amigos');

    amigos.push(nome); // Adiciona o nome à lista de amigos

    if (lista.textContent === '') {
        lista.textContent = nome;
    } else {
        lista.textContent = lista.textContent + ', ' + nome;
    }

    amigo.value = ''; // Limpa o campo
}

// Função para sortear os amigos
function sortear() {
    if (amigos.length < 4) {
        alert('Adicione no mínimo 4 amigos para realizar o sorteio!');
        return;
    }

    embaralha(amigos);
    let sorteio = document.getElementById('lista-sorteio');
    sorteio.innerHTML = ''; // Limpa o sorteio anterior

    for (let i = 0; i < amigos.length; i++) {
        if (i == amigos.length - 1) {
            sorteio.innerHTML += amigos[i] + ' --> ' + amigos[0] + '<br>';
        } else {
            sorteio.innerHTML += amigos[i] + ' --> ' + amigos[i + 1] + '<br>';
        }
    }
}

// Função para embaralhar a lista de amigos
function embaralha(lista) {
    for (let indice = lista.length; indice; indice--) {
        const indiceAleatorio = Math.floor(Math.random() * indice);

        [lista[indice - 1], lista[indiceAleatorio]] =
            [lista[indiceAleatorio], lista[indice - 1]];
    }
}

// Função para reiniciar a lista de amigos e o sorteio
function reiniciar() {
    amigos = [];
    document.getElementById('lista-amigos').innerHTML = '';
    document.getElementById('lista-sorteio').innerHTML = '';
}

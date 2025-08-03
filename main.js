document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('form-contato');
    const listaContatos = document.getElementById('lista-contatos');
    const mensagemStatus = document.getElementById('mensagem-status');

    let contatos = JSON.parse(localStorage.getItem('contatos')) || [];

    renderizarContatos();

    function renderizarContatos() {
        listaContatos.innerHTML = '';
        contatos.forEach((contato, index) => {
            const li = document.createElement('li');

            const span = document.createElement('span');
            span.textContent = `${contato.nome} - ${contato.telefone}`;
            li.appendChild(span);

            const btnEditar = document.createElement('button');
            btnEditar.textContent = 'Atualizar';
            btnEditar.classList.add('btn-editar');
            btnEditar.onclick = () => editarContato(index);
            li.appendChild(btnEditar);

            const btnExcluir = document.createElement('button');
            btnExcluir.textContent = 'Excluir';
            btnExcluir.classList.add('btn-excluir');
            btnExcluir.onclick = () => excluirContato(index);
            li.appendChild(btnExcluir);

            listaContatos.appendChild(li);
        });
    }

    function mostrarMensagem(texto, tipo) {
        mensagemStatus.textContent = texto;
        mensagemStatus.className = `mensagem ${tipo}`;
        mensagemStatus.style.display = 'block';
        setTimeout(() => {
            mensagemStatus.style.display = 'none';
        }, 3000);
    }

    function validarTelefone(telefone) {
        const somenteNumeros = telefone.replace(/\D/g, '');
        return somenteNumeros.length >= 8;
    }

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const nome = document.getElementById('nome').value.trim();
        const telefone = document.getElementById('telefone').value.trim();

        if (!nome || !telefone) {
            mostrarMensagem('Preencha todos os campos.', 'erro');
            return;
        }

        if (!validarTelefone(telefone)) {
            mostrarMensagem('Telefone inválido! Deve ter pelo menos 8 números.', 'erro');
            return;
        }

        contatos.push({ nome, telefone });
        salvarContatos();
        renderizarContatos();
        form.reset();
        mostrarMensagem('Contato salvo com sucesso!', 'sucesso');
    });

    function salvarContatos() {
        localStorage.setItem('contatos', JSON.stringify(contatos));
    }

    function editarContato(index) {
        const novoNome = prompt('Digite o novo nome:', contatos[index].nome);
        const novoTelefone = prompt('Digite o novo telefone:', contatos[index].telefone);

        if (novoNome && validarTelefone(novoTelefone)) {
            contatos[index].nome = novoNome.trim();
            contatos[index].telefone = novoTelefone.trim();
            salvarContatos();
            renderizarContatos();
            mostrarMensagem('Contato atualizado com sucesso!', 'sucesso');
        } else {
            mostrarMensagem('Telefone inválido ou dados não alterados.', 'erro');
        }
    }


    function excluirContato(index) {
        if (confirm('Deseja realmente excluir este contato?')) {
            contatos.splice(index, 1);
            salvarContatos();
            renderizarContatos();
            mostrarMensagem('Contato excluído com sucesso!', 'sucesso');
        }
    }
});
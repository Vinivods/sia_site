// modal
const modalElement = document.getElementById('cnpjModal');
const modalInstancia = new bootstrap.Modal(modalElement);

// checar cnpj
document.getElementById('btnConsultar').addEventListener('click', function () {
    const cnpj = document.getElementById('cnpj').value;

    if (cnpj) {
        // fetch(`https://api.opencnpj.org/${cnpj}`)
        //   .then(response => response.json()) // Converte a resposta para JSON
        //   .then(data => console.log(data))   // Manipula os dados
        //   .catch(error => console.error('Erro:', error)); // Trata erros

        // 37543498000149
        fetch(`https://api.opencnpj.org/${cnpj}`)
            .then(response => response.json())
            .then(data => {
                if (data.erro) {
                    alert("Erro: " + data.erro);
                } else {
                    // dados cadastro
                    document.getElementById('razao_social').value = data.razao_social;
                    document.getElementById('email').value = data.email;

                    const tel = data.telefones[0];
                    const numeroFormatado = tel.numero.length === 8
                        ? tel.numero.slice(0, 4) + '-' + tel.numero.slice(4)
                        : tel.numero.slice(0, 5) + '-' + tel.numero.slice(5);

                    const telefoneCompleto = `(${tel.ddd}) ${numeroFormatado}`;
                    document.getElementById('telefone').value = telefoneCompleto;

                    // endereço
                    document.getElementById('cep').value = data.cep;
                    document.getElementById('logradouro').value = data.logradouro;
                    document.getElementById('numero').value = data.numero;
                    document.getElementById('complemento').value = data.complemento;
                    document.getElementById('municipio').value = data.municipio;
                    document.getElementById('uf').value = data.uf;
                    document.getElementById('status').value = data.situacao_cadastral;

                    // endereço cobrança
                    document.getElementById('cep_cobranca').value = data.cep;
                    document.getElementById('logradouro_cobranca').value = data.logradouro;
                    document.getElementById('numero_cobranca').value = data.numero;
                    document.getElementById('complemento_cobranca').value = data.complemento;
                    document.getElementById('municipio_cobranca').value = data.municipio;
                    document.getElementById('uf_cobranca').value = data.uf;

                    // porte
                    if (data.porte_empresa == 'Demais') {
                        document.getElementById("grandeporte").checked = true;
                    } else if (data.porte_empresa == 'Empresa de pequeno porte') {
                        document.getElementById("pequenoporte").checked = true;
                    } else if (data.porte_empresa == 'Micro empresa') {
                        document.getElementById("microporte").checked = true;
                    } else {
                        return
                    }

                    // administrador
                    const listaSocios = data.QSA;
                    const administradorFisico = listaSocios.find(socio => 
                    socio.qualificacao_socio === "Administrador" && 
                    socio.identificador_socio === "Pessoa Física"
                    );

                    if (administradorFisico) {
                    console.log("Encontrei:", administradorFisico.cnpj_cpf_socio);
                    } else {
                    console.log("Nenhum administrador pessoa física nesta empresa.");
                    }
                    document.getElementById("nome_administrador").value = administradorFisico.nome_socio;
                    document.getElementById("cpf_administrador").value = administradorFisico.cnpj_cpf_socio;

                }
            })
            .catch(error => console.error('Erro na requisição:', error));
    } else {
        modalInstancia.show()
    }
});

document.getElementById('cnpj').value = document.getElementById('cnpj').value.str.replace(/^\.|\.$/g, "");

function adicionarLinha() {
    // const area = document.getElementById("area_regulada").value;
    const area = document.getElementById("area_selecionada").value;
    const codigo = document.getElementById("cod_nfi").value;
    
    if (area && codigo) {
        const tabela = document.getElementById("tabelaAreas").getElementsByTagName('tbody')[0];
        const novaLinha = tabela.insertRow();
        
        novaLinha.innerHTML = `
            <td>${area}</td>
            <td>${codigo}</td>
            <td class="btn-group">
                <button class="btn-edit d-flex align-items-center gap-1" onclick="event.preventDefault(); editarLinha(this)"><svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 1025 1023">
                    <path fill="currentColor" d="M896.428 1023h-768q-53 0-90.5-37.5T.428 895V127q0-53 37.5-90t90.5-37h576l-128 127h-384q-27 0-45.5 19t-18.5 45v640q0 27 19 45.5t45 18.5h640q27 0 45.5-18.5t18.5-45.5V447l128-128v576q0 53-37.5 90.5t-90.5 37.5zm-576-464l144 144l-208 64zm208 96l-160-159l479-480q17-16 40.5-16t40.5 16l79 80q16 16 16.5 39.5t-16.5 40.5z"/></svg>Editar</button>

                <button class="btn-delete d-flex align-items-center gap-1" onclick="excluirLinha(this)"><svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 26 26">
                    <path fill="currentColor" d="M11.5-.031c-1.958 0-3.531 1.627-3.531 3.594V4H4c-.551 0-1 .449-1 1v1H2v2h2v15c0 1.645 1.355 3 3 3h12c1.645 0 3-1.355 3-3V8h2V6h-1V5c0-.551-.449-1-1-1h-3.969v-.438c0-1.966-1.573-3.593-3.531-3.593h-3zm0 2.062h3c.804 0 1.469.656 1.469 1.531V4H10.03v-.438c0-.875.665-1.53 1.469-1.53zM6 8h5.125c.124.013.247.031.375.031h3c.128 0 .25-.018.375-.031H20v15c0 .563-.437 1-1 1H7c-.563 0-1-.437-1-1V8zm2 2v12h2V10H8zm4 0v12h2V10h-2zm4 0v12h2V10h-2z"/></svg>Excluir</button>
            </td>
        `;
    }

    document.getElementById('area_selecionada').value = "";
    document.getElementById('cod_nfi').value = "";
}

function excluirLinha(botao) {
    // if (confirm("Tem certeza que deseja excluir esta linha?")) {
    //     const linha = botao.parentNode.parentNode;
    //     linha.parentNode.removeChild(linha);
    // }

    const linhaExcluir = botao.closest('tr');
    // const linhaExcluir = botao.parentNode.parentNode;
    // linhaExcluir.parentNode.removeChild(linhaExcluir);

    const meuModalElementoExcluir = document.getElementById('modalExcluir');
    meuModalElementoExcluir.linhaAlvoExluir = linhaExcluir;
    const instanciaModalExcluir = new bootstrap.Modal(meuModalElementoExcluir);
    instanciaModalExcluir.show();
}

function confirmarExclusao() {
    const meuModalElementoExcluir = document.getElementById('modalExcluir');
    const linhaExcluir = meuModalElementoExcluir.linhaAlvoExluir;

    linhaExcluir.parentNode.removeChild(linhaExcluir)
}

function editarLinha(botao) {
    // 1. Impede qualquer comportamento de formulário pai
    // (Caso não tenha colocado no HTML, pode colocar aqui)
    
    const linha = botao.closest('tr'); // Forma mais moderna de achar o <tr> pai
    const areaAtual = linha.cells[0].innerText;
    const codigoAtual = linha.cells[1].innerText;

    // 2. Preenche os inputs do modal
    document.getElementById('area_regulada_editar').value = areaAtual;
    document.getElementById('cod_nfi_editar').value = codigoAtual;

    // 3. ARMAZENA a referência da linha dentro do elemento do Modal
    const meuModalElemento = document.getElementById('modalEditarM');
    meuModalElemento.linhaAlvo = linha; 

    // 4. Abre o modal
    const instanciaModal = new bootstrap.Modal(meuModalElemento);
    instanciaModal.show();
}

function salvarAreaEditada() {
    const meuModalElemento = document.getElementById('modalEditarM');
    
    // Recupera a linha que guardamos lá no passo anterior
    const linha = meuModalElemento.linhaAlvo;

    const novaArea = document.getElementById('area_regulada_editar').value;
    const novoCodigo = document.getElementById('cod_nfi_editar').value;

    if (linha && novaArea && novoCodigo) {
        // Atualiza a tabela
        linha.cells[0].innerText = novaArea;
        linha.cells[1].innerText = novoCodigo;
    }
}

function selecionarAreaRegulada() {
    // Pegamos o elemento que disparou o clique (o item da lista)
    const itemClicado = event.target;

    // Verificamos se o que foi clicado é realmente um link do dropdown
    if (itemClicado.classList.contains('dropdown-item')) {
        
        // Pegamos o texto dentro do link
        const valorSelecionado = itemClicado.innerText;

        // Exibe o alerta para teste
        document.getElementById('area_selecionada').value = valorSelecionado;
    }
}

function selecionarAreaEditada() {
    // Pegamos o elemento que disparou o clique (o item da lista)
    const itemClicadoArea = event.target;

    // Verificamos se o que foi clicado é realmente um link do dropdown
    if (itemClicadoArea.classList.contains('dropdown-item')) {
        
        // Pegamos o texto dentro do link
        const valorSelecionadoArea = itemClicadoArea.innerText;

        // Exibe o alerta para teste
        document.getElementById('area_regulada_editar').value = valorSelecionadoArea;
    }
}

// excluir linha
// function excluirLinha(botao) {

// }
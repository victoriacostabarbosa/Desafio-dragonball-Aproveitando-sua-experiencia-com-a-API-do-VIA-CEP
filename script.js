const form = document.getElementById('formulario-personagem');
const campoNome = document.getElementById('campo-nome');
const mensagemStatus = document.getElementById('mensagem-status');
const campoGenero = document.getElementById('campo-genero');
const campoKi = document.getElementById('campo-ki');
const campoMaxKi = document.getElementById('campo-maxki');
const campoRaca = document.getElementById('campo-raca');
const campoAfiliacao = document.getElementById('campo-afiliacao');
const imagemPersonagem = document.getElementById('imagem-personagem');

form.addEventListener('submit', async (evento) => {
    evento.preventDefault();
    mensagemStatus.textContent = '';
    mensagemStatus.className = 'mensagem';

    const nome = campoNome.value.trim();
    if (nome === '') {
        exibirMensagem('Digite o nome de um personagem.', 'erro');
        return;
    }

    limparCampos();

    const url = `https://dragonball-api.com/api/characters?name=${encodeURIComponent(nome)}`;

    try {

        exibirMensagem('Buscando personagem...', 'carregando');

        const resposta = await fetch(url);

        if (!resposta.ok) {
            throw new Error('Erro ao consultar a API.');
        }

        const dados = await resposta.json();

        const personagem = Array.isArray(dados)
            ? dados.find(p => p.name.toLowerCase() === nome.toLowerCase())
            : dados;

        if (!personagem) {
            exibirMensagem('Personagem não encontrado!', 'erro');
            return;
        }

        campoGenero.value = personagem.gender === 'Male' ? 'Masculino' :
            personagem.gender === 'Female' ? 'Feminino' :
                'Não informado';

        campoKi.value = personagem.ki || 'Não informado';

        campoMaxKi.value = personagem.maxKi || 'Não informado';

        campoRaca.value = personagem.race === 'Saiyan' ? 'Saiyajin' :
            personagem.race === 'Human' ? 'Humano' :
                personagem.race === 'Namekian' ? 'Namekuseijin' :
                    personagem.race === 'Android' ? 'Androide' :
                        personagem.race || 'Não informado';

        campoAfiliacao.value = personagem.affiliation === 'Z Fighter' ? 'Guerreiro Z' :
            personagem.affiliation || 'Não informado';
        if (personagem.image) {
            imagemPersonagem.src = personagem.image;
            imagemPersonagem.alt = personagem.name;
            imagemPersonagem.hidden = false;
        }

        exibirMensagem('Personagem encontrado com sucesso!', 'carregando');

    } catch (erro) {

        console.error('Erro ao consultar a API:', erro);

        exibirMensagem('Falha na conexão com a API. Tente novamente.', 'erro');

        limparCampos();
    }
});

function limparCampos() {
    campoGenero.value = '';
    campoKi.value = '';
    campoMaxKi.value = '';
    campoRaca.value = '';
    campoAfiliacao.value = '';

    imagemPersonagem.src = '';
    imagemPersonagem.hidden = true;
}

function exibirMensagem(texto, tipo) {
    mensagemStatus.textContent = texto;
    mensagemStatus.className = `mensagem ${tipo}`;

}

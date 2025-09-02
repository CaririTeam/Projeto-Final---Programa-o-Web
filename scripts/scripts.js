// Capturar dados do formulário -> criar um objeto com os dados -> salvar no LocalStorage

import {Contato} from './Contato.js'


const elementoFormulario = document.getElementById('formulario');
const elementoLista = document.getElementById('lista-contatos');

// salva os dados no localStorage
elementoFormulario.addEventListener('submit', async (event) =>{
    event.preventDefault();

    //captura dos dados do formulario
    let id = document.getElementById('input-ID').value;    
    

    if(id === ""){       
        id = Date.now();
    }
    
    const nome = document.getElementById('nome').value;
    const email = document.getElementById('email').value;
    const telefone = document.getElementById('telefone').value; 

    const novoContato = new Contato(id, nome, email, telefone);
    
    try {
        // Verifica se o contato já existe na API

        console.log(`id: ${id}`);

        const verificar = await fetch(`http://localhost:3000/contatos/${id}`);

    
        console.log("Status da resposta:", verificar.status);
        
        if (verificar.ok) {
            
            // Contato existe / editar (PUT)
            const resposta = await fetch(`http://localhost:3000/contatos/${id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(novoContato)
            });
                
            if (!resposta.ok) throw new Error('Erro ao editar contato');
            alert('Contato atualizado com sucesso!');
        } else {
            
            // Contato não existe / novo (POST)
            const resposta = await fetch('http://localhost:3000/contatos', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(novoContato)
            });

            if (!resposta.ok) throw new Error('Erro ao criar contato');
            alert('Novo contato criado com sucesso!');
        }

        elementoFormulario.reset();
        location.reload();

    } catch (erro) {
        console.error('Erro:', erro);
        alert('Ocorreu um problema ao salvar os dados.');
    }
    
});


//Botões de Novo contato e Lista de contatos
const btnNovoContato = document.getElementById('botao-novo');
btnNovoContato.addEventListener("click", inserirDados);

const btnListaContato = document.getElementById('botao-lista');
btnListaContato.addEventListener("click", listarDados);


//abre o formulário para inserção de dados
function inserirDados(){

    //limpa o container dos botões e cria um botõ salvar
    const containerBtn = document.getElementById('container-btn-form');
    containerBtn.innerHTML = ""; 
    const btnSalvar= document.createElement('button');
    btnSalvar.innerHTML = "Salvar";
    btnSalvar.style.backgroundColor = "green";

    const btnCancelar= document.createElement('button');
    btnCancelar.innerHTML = "Cancelar";
    btnCancelar.style.backgroundColor = "red";
    btnCancelar.addEventListener("click", (event) => {
        location.href = "./index.html"
    });

    containerBtn.style.display = "flex";
    containerBtn.style.flexDirection = "row";
    containerBtn.style.justifyContent = "space-around";
    containerBtn.style.gridColumn = "3";
    containerBtn.style.gridRow = "2";

    containerBtn.appendChild(btnSalvar);
    containerBtn.appendChild(btnCancelar);
    
    const elementoFormulario = document.getElementById('formulario');
    const elementoLista = document.getElementById('lista-contatos');
    document.getElementById('texto-inicial').style.display = "none";;
    document.getElementById('imagem-fundo').style.display = "none";
    document.getElementById('titulo').innerHTML = "Novo Contato";
    document.getElementById('img-home').style.display = "block";

    //adiciona caminho atual ao breadcrum
    document.getElementById('separador-caminho').innerHTML = "|"; 
    document.getElementById('refAtual').innerHTML = "Novo contato"; 

    
    elementoFormulario.style.display = "grid";
    elementoLista.style.display = "none";
    elementoFormulario.reset();
}

// Recuperar os dados do localStorage e mostrar no corpo da página, na secção <main>
async function listarDados(){

    const elementoFormulario = document.getElementById('formulario');
    const elementoLista = document.getElementById('lista-contatos');  
    const textoInicial = document.getElementById('texto-inicial');
    document.getElementById('imagem-fundo').style.display = "none";
    document.getElementById('img-home').style.display = "block";

    //adiciona um titulo a página da Lista de contatos
    document.getElementById('titulo').innerHTML = "Lista de Contatos";

    //adiciona caminho atual ao breadcrum
    document.getElementById('separador-caminho').innerHTML = "|"; 
    document.getElementById('refAtual').innerHTML = "Lista de contatos"; 

    elementoLista.innerHTML = '';

    //cria o cabeçalho da lista de contatos
    const cabecalhoNome = document.createElement('div');
    cabecalhoNome.innerHTML = "Nome";   
    const cabecalhoEmail = document.createElement('div');
    cabecalhoEmail.innerHTML = "Email";    
    const cabecalhoTelefone = document.createElement('div');
    cabecalhoTelefone.innerHTML = "Telefone";
    const cabecalhoVazio = document.createElement('div');  // cria um espaço vazio no cabaçalho da lista de contatos
    cabecalhoVazio.style.borderBottom = "none";    

    elementoLista.appendChild(cabecalhoNome);
    elementoLista.appendChild(cabecalhoEmail);
    elementoLista.appendChild(cabecalhoTelefone);
    elementoLista.appendChild(cabecalhoVazio);
        
    textoInicial.style.display = "none";
    elementoFormulario.style.display = "none";
    elementoLista.style.display = "grid";

    //Lista os contatos salvos       
    const listaSalva = await fetch('http://localhost:3000/contatos')
        .then(res => {
            if (!res.ok) throw new Error('Erro ao buscar contatos');
            return res.json();
        })
        .catch(err => {
            console.error('Erro ao buscar dados da API:', err);
            return []; // Retorna lista vazia em caso de erro
    });


    listaSalva.forEach((x) => {

        const novoElementoNome = document.createElement('span');
        novoElementoNome.innerHTML = x.nome;

        const novoElementoEmail = document.createElement('span');
        novoElementoEmail.innerHTML = x.email;

        const novoElementoTelefone = document.createElement('span');
        novoElementoTelefone.innerHTML = x.telefone;

        //cria um botão editar ao lado do contato salvo
        const botaoEditar = document.createElement('button');
        botaoEditar.innerHTML = "Editar";
        botaoEditar.onclick = function(){
            editarContatos(x.id);
        };

        elementoLista.appendChild(novoElementoNome);
        elementoLista.appendChild(novoElementoEmail);
        elementoLista.appendChild(novoElementoTelefone);
        elementoLista.appendChild(botaoEditar);
                    
    });   
    
}

async function editarContatos(id){
    console.log(`id: ${id}`);

        elementoFormulario.style.display = "grid";
        elementoLista.style.display = "none";

        document.getElementById('separador-caminho').innerHTML = "|"; 
        document.getElementById('refAtual').innerHTML = "Editar contatos"; 
        document.getElementById('titulo').innerHTML = "Editar Contatos";

        const listaSalva = await fetch('http://localhost:3000/contatos')
            .then(res => {
                if (!res.ok) throw new Error('Erro ao buscar contatos');
                return res.json();
            })
            .catch(err => {
                console.error('Erro ao buscar dados da API:', err);
                return []; // Retorna lista vazia em caso de erro
        });

        const objBuscado = listaSalva.find(x => x.id === id);

        //inserindo os valores recuperados nos inputs do formulário
        document.getElementById('input-ID').value = id;
        document.getElementById('nome').value = objBuscado.nome;
        document.getElementById('email').value = objBuscado.email;
        document.getElementById('telefone').value = objBuscado.telefone;

        //limpar o container dos botões
        const containerBtn = document.getElementById('container-btn-form');
        containerBtn.innerHTML = "";        

        //cria novos botões
        const btnEditar= document.createElement('button');
        const btnCancelar= document.createElement('button');
        const btnExcluir= document.createElement('button');
        
        btnCancelar.innerHTML = "Cancelar";
        btnCancelar.style.backgroundColor = "red"    
        btnCancelar.type = "button";
        btnCancelar.onclick = function(){location.reload()};  
        btnExcluir.innerHTML = "Excluir";
        btnExcluir.style.backgroundColor = "orange";   
        btnExcluir.type = "button";  
        btnEditar.innerHTML = "Editar";
        btnEditar.style.backgroundColor = "green";   
        btnEditar.type = "submit";  
        
        containerBtn.appendChild(btnEditar);
        containerBtn.appendChild(btnCancelar);
        containerBtn.appendChild(btnExcluir);
        
        
        containerBtn.style.display = "flex";     
        containerBtn.style.flexDirection = "row";
        containerBtn.style.justifyContent = "space-around";
        containerBtn.style.gridColumn = "3";
        containerBtn.style.gridRow = "2";

        
        btnExcluir.addEventListener("click", async (event) =>{

            elementoFormulario.reset();
            try{
                const resposta = await fetch(`http://localhost:3000/contatos/${id}`, {
                    method: 'DELETE'
                });

                console.log("Status da resposta DELETE:", resposta.status);
                if (!resposta.ok) throw new Error('Erro ao excluir contato');

                    alert('Contato excluído com sucesso!');
            } catch (erro) {
                console.error("Erro na exclusão:", erro);
                alert('Falha ao excluir contato.');
            }
            
            
        });

        return;
    }
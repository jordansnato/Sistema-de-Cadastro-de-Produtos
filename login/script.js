

function entrar(){
    let nome = document.getElementById("user").value
    let email = document.getElementById("email").value
    let senha = document.getElementById("senha").value
    let mensagem = document.getElementById("msgm")


    if(nome === "" || email === "" ||  senha === ""){
        mensagem.innerText = "Favor preenncha os campos!!"
    }else{
        mensagem.innerText = "Login realizado com sucesso!!"
        window.open("../entrar/index.html") 
    }
}

function cadastrarUsuario(){
    let Email = document.getElementById("Email").value
    let user = document.getElementById("NomeUsuario").value
    let CriarSenha = document.getElementById("senha").value
    let confirmarSenha = document.getElementById("ConfirmarSenha").value
    let resposta = document.getElementById("resposta")

    if(Email === "" || user === "" || CriarSenha === "" || confirmarSenha === ""){
        resposta.innerText = "Favor preencha todos os campos!"
    }else if(CriarSenha != confirmarSenha){
        resposta.innerText = "Favor digite a mesma senha"
    }else{
        resposta.innerText = "Cadastro realizado com sucesso!!"
        window.open("../login/index.html") 
    }

}

let produtos = [];

function cadastrar(){
    let nomeProduto = document.getElementById("nome").value
    let valorProduto = document.getElementById("preco").value
    let quantidade = document.getElementById("qtds").value
    let select = document.getElementById("produto")


    if(nomeProduto === '' || valorProduto === '' || quantidade === ''){
        alert("Prencha todos os campos")
        return
    }

    produtos.push({
        nome: nomeProduto,
        preco: Number(valorProduto),
        quantidade: Number(quantidade)
    })

    

    // limpar inputs
    document.getElementById("nome").value = ""
    document.getElementById("preco").value = ""
    document.getElementById("qtds").value = ""

    console.log(produtos)
}

function consultarProdutos(){
    let  mensagem = document.getElementById("msgm")

    mensagem.innerText = ""

    produtos.forEach(item => {
        msgm.innerText +=
        "Produto: " + item.nome  + " |"+
        " Preço: R$" + item.preco + " |"+
        " Quantidade: "+ item.quantidade +
        "\n"
    });
}

function valorDoEstoque(){
    let NomeDigitado = document.getElementById("calcular").value
    let valorEstoque = document.getElementById("valorEstoque")

    if(NomeDigitado === ""){
        valorEstoque.innerText = "Digite um produto cadastrado"
        return
    }

    let valor = produtos.reduce((acumulador, item)=>{
        if(item.nome === NomeDigitado){
            return acumulador + (item.preco * item.quantidade)
        }
        return acumulador
    },0)

    if(valor > 0 ){
        valorEstoque.innerText = `Total em estoque de ${NomeDigitado} é de R$${valor.toFixed(2)}`
    }else{
         valorEstoque.innerText = "Produto não encontrado"
    }
}
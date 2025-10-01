const postFormulario = document.querySelector("#form-post");
const titulo = document.querySelector("#titulo-post");
const conteudo = document.querySelector("#conteudo-post");
const titulorenderizar = document.querySelector("#renderizador-titulo");
const conteudorenderizador = document.querySelector("#renderizador-conteudo");

postFormulario.addEventListener("submit", event => {
    event.preventDefault();

    const data = {
        title: titulo.value,
        body: conteudo.value, 
        userId:1
    };

    fetch("https://jsonplaceholder.typicode.com/posts", {
        method: 'POST',
        body: JSON.stringify(data),
        headers: {
            "Content-type": "application/json; charset=UTF-8"
        }
    })

    .then(response => {
        if(!response.ok) {
            throw new Error('Erro na requisição: ' + response.status);
        }
           return response.json();
    })

    .then(data => {
        console.log(data);

        titulorenderizar.innerHTML = data.title;
        conteudorenderizador.innerHTML = data.body;
         
        postFormulario.reset();
    })


    .catch(error => {
        titulorenderizar.innerHTML = 'Erro ao postar';
        conteudorenderizador.innerHTML = error.message;
    });

});

 

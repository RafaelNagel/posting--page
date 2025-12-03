const form = document.getElementById('post-form');               
const titulo = document.getElementById('titulo');               
const conteudo = document.getElementById('conteudo');          

const tituloRenderizar = document.getElementById('titulo-renderizar'); 
const conteudoRenderizar = document.getElementById('conteudo-renderizar');

const limparBtn = document.getElementById('limpar');

form.addEventListener('submit', function(e){
  e.preventDefault(); 

  const data = {
    title: titulo.value,
    body: conteudo.value,
    userId: 1
  };


  fetch('https://jsonplaceholder.typicode.com/posts', {
    method: "POST",
    body: JSON.stringify(data),
    headers: { "Content-type": "application/json; charset=UTF-8" }
  })
  .then(response => response.json())
  .then(result => {
    tituloRenderizar.innerHTML = result.title;
    conteudoRenderizar.innerText = result.body;

    titulo.value = '';
    conteudo.value = '';
  })
  .catch(error => {
    console.error('Erro:', error);
    tituloRenderizar.innerHTML = 'Erro ao enviar post';
    conteudoRenderizar.innerText = 'Confira o console para detalhes.';
  });
});

limparBtn.addEventListener('click', () => {
  titulo.value = '';
  conteudo.value = '';
  tituloRenderizar.innerHTML = 'Título do post aparecerá aqui';
  conteudoRenderizar.innerText = 'O conteúdo do post aparecerá aqui após envio.';
});
// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.
let amigos = [];
let listaAmigos = document.getElementById('listaAmigos');

function AñadirAmigos(){
    let NombreAgregado = document.getElementById('amigo').value;
    
    //Mostrar error cuando no ingresa un valor
    if (NombreAgregado === ""){
        alert ('Inserte un nombre, por favor');
        return;
    }

    //Validar que no exista
    if (amigos.includes(NombreAgregado)){
        alert ('Este amigo ya fue agregado');
        return;
    } 
    //Limpiar la lista

    listaAmigos.innerHTML = "";

    //Agregar amigos
    amigos.push(NombreAgregado);
    
    //Imprimir amigos
    amigos.forEach(X =>{
         let item = document.createElement('li');
         item.textContent = X;
         listaAmigos.appendChild (item);
    });

        limpiarcaja();
}

    function sortearAmigo(){
   const indiceRandom = Math.floor(Math.random()*amigos.length);
   const ganador = amigos [indiceRandom];
    let resultado = document.getElementById ('resultado');
    let mensajeGanador = 'El ganador del sorteo es: '+ ganador; 
    resultado.textContent = mensajeGanador;
    listaAmigos.innerHTML = "";
    }
   
    
function limpiarcaja(){
    document.querySelector('#amigo').value = '';
}
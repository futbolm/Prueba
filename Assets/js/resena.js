const resenas = document.querySelectorAll('.resenas');
const nextResena = document.getElementById('arrowNexCliente'); 
const prevResena = document.getElementById('ArrowPrevCliente'); 

let clienteActual =0; 
let clienteVisible = 3; 

function ActualizarClientesVisibles(){
    if(window.innerWidth<=768){
        clienteVisible=1;
    }else{
        clienteVisible=3; 
    }

    mostrarCliente(); 
}


function mostrarCliente(){
    resenas.forEach((resena,index)=>{
        if(index>=clienteActual && index<clienteActual+clienteVisible){
            resena.style.display='block'; 
        }else{
            resena.style.display='none'; 
        }
    })
}

function avanzarCliente(){
    if(clienteActual<resenas.length - clienteVisible){
        clienteActual++; 
        mostrarCliente(); 
    }
}

function retrocederCliente(){
    if(clienteActual>0){
        clienteActual--; 
        mostrarCliente(); 
    }
}


nextResena.addEventListener('click',avanzarCliente); 
prevResena.addEventListener('click',retrocederCliente); 

window.addEventListener('resize',ActualizarClientesVisibles); 
ActualizarClientesVisibles(); 
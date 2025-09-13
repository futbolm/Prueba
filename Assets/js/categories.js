const categories = document.querySelectorAll('.categories'); 

const nexButton = document.getElementById('arrowRight'); 
const prevButton = document.getElementById('ArrowLeft');

let indiceActual =0; 
let elementosVisible=6; 


function ActualizarElementosVisibles (){
    if(window.innerWidth<=500){
        elementosVisible=1;
    }else if(window.innerWidth<=768){
        elementosVisible=2; 
    }else{
        elementosVisible=6;
    }

    mostrarCategories(); 
}

function mostrarCategories(){
    categories.forEach((categorie,index)=>{
        if(index>=indiceActual&& index< indiceActual + elementosVisible){
            categorie.style.display='block';
        }else{
            categorie.style.display='none'
        }
    })
}

function avanzarCategories(){
    if(indiceActual<categories.length - elementosVisible){
        indiceActual++; 
        mostrarCategories(); 
    }
}

function retrocederCategories(){
    if(indiceActual>0){
        indiceActual--; 
        mostrarCategories(); 
    }
}

nexButton.addEventListener('click',avanzarCategories); 
prevButton.addEventListener('click',retrocederCategories); 


window.addEventListener('resize',ActualizarElementosVisibles); 
ActualizarElementosVisibles();

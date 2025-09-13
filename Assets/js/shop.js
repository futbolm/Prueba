const shops = document.querySelectorAll('.shop');

const shopNext = document.getElementById('arrowNexte'); 
const shopPrev = document.getElementById('ArrowPreve');


let shopVisibles =4; 
let shopActual =0; 

function ActualizarElementoShop(){
    if(window.innerWidth<=768){
        shopVisibles=1; 
    }else{
        shopVisibles=4; 
    }

    mostrarShop(); 
}

function mostrarShop(){
    shops.forEach((shop,index)=>{
        if(index>=shopActual && index<shopActual + shopVisibles){
            shop.style.display='block'; 
        }else{
            shop.style.display='none'; 
        }
    })
}


function avanzarShop(){
    if(shopActual<shops.length - shopVisibles ){
        shopActual++; 
        mostrarShop(); 
    }
}


function retrocederShop(){
    if(shopActual>0){
        shopActual--; 
        mostrarShop(); 
    }
}

shopNext.addEventListener('click',avanzarShop); 
shopPrev.addEventListener('click',retrocederShop);

window.addEventListener('resize',ActualizarElementoShop); 
ActualizarElementoShop(); 
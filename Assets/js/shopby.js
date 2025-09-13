const shopBys = document.querySelectorAll('.ShopBy'); 
const shopNextBy = document.getElementById('arrowNextShopby'); 
const shopPrevBy= document.getElementById('ArrowPrevShopby'); 

let shopByActual =0; 
let shopByMostrar=3; 


function ActualizarElementoShopby(){
    if(window.innerWidth<=768){
        shopByMostrar=1; 
    } else if(window.innerWidth<1100){
        shopByMostrar=2;
    }else{
        shopByMostrar=3; 
    }

    mostrarShopBy(); 
}


function mostrarShopBy(){
    shopBys.forEach((shopby,index)=>{
        if(index>=shopByActual && index<shopByActual + shopByMostrar){
            shopby.style.display='block'; 
        }else{
            shopby.style.display='none'; 
        }
    })
}

function avanzarShopBy(){
    if(shopByActual<shopBys.length - shopByMostrar ){
        shopByActual++; 
        mostrarShopBy(); 
    }
}

function retrocederShopBys(){
    if(shopByActual>0){
        shopByActual--; 
        mostrarShopBy(); 
    }
}

shopNextBy.addEventListener('click',avanzarShopBy); 
shopPrevBy.addEventListener('click',retrocederShopBys); 


window.addEventListener('resize',ActualizarElementoShopby); 
ActualizarElementoShopby(); 



const trending = document.querySelectorAll('.trending'); 
const next = document.getElementById('arrowNext');
const prev = document.getElementById('ArrowPrev'); 

let elementosActual =0; 
let tradingVisible =4; 

function ActualizarTrendingVisibles(){
    if(window.innerWidth<=768){
        tradingVisible=1; 
    }else{
        tradingVisible=4; 
    }

    mostrarTrading(); 
}

function mostrarTrading(){
    trending.forEach((trendin,index)=>{
        if(index>=elementosActual && index<elementosActual + tradingVisible){
            trendin.style.display='block'; 
        }else{
            trendin.style.display='none'; 
        }
    })
}

function avanzarTrending(){
    if(elementosActual<trending.length - tradingVisible){
        elementosActual++; 
        mostrarTrading(); 
    }

}

function retrocederTrending(){
    if(elementosActual>0){
        elementosActual--; 
        mostrarTrading(); 
    }
}
next.addEventListener('click',avanzarTrending); 
prev.addEventListener('click',retrocederTrending); 

window.addEventListener('resize',ActualizarTrendingVisibles); 
ActualizarTrendingVisibles();
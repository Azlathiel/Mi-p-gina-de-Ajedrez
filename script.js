function contador(id, objetivo){

let elemento = document.getElementById(id);

let valor = 0;

let intervalo = setInterval(() => {

valor++;

elemento.textContent = valor;

if(valor >= objetivo){
clearInterval(intervalo);
}

},10);

}

contador("alumnos",500);
contador("torneos",120);
contador("partidas",5000);
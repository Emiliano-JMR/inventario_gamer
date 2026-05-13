let productos = ["Mouse","Teclado","Monitor","Audifonos"];



function menu (){
    seleccion = 0;
    while(seleccion !== 8){
        //muestra las opciones al usuario
        seleccion = Number(prompt(
            `~Inventario Gamer~
            --> Bienvenido <--
            1.- Mostrar inventario 
            2.- Agregar producto
            3.- Eliminar ultimo producto
            4.- Reemplazar Producto
            5.- Buscar producto
            6.- Ordenar inventario
            7.- Mostrar cantidad
            8.- Salir `));  

            switch (seleccion) { 
            case 1:
                mostrarInventario(productos);
                break;
            case 2:
                agregarProducto(productos);
                break;
            case 3:
                eliminarUltimoProducto(productos); 
                break;
            case 4:
                reemplazarProducto(productos); 
                break;
            case 5:
                buscarProducto(productos); 
                break;
            case 6:
                ordenarInventario(productos); 
                break;
            case 7:
                mostrarCantidad(productos); 
                break;
            case 8:
                alert("Saliendo del inventario");
                break;
            default:
                alert("opcion no valida, intenta de nuevo.");
                break;
            }//case
                        
    }//while
}//menu

function mostrarInventario (array){

    array.forEach((elemento,indice) => console.log(`${indice}: ${elemento}`));
}
mostrarInventario(productos);

function agregarProducto (array){
   let elemento = prompt("¿Que articulo quieres agregar?");
    array.push(elemento);
    console.log(`Agrwgado: ${elemento}`);
}

function eliminarUltimoProducto (array){
    
    array.pop();
    console.log(`Ultimo elemento eliminado ${array}`);
}

function reemplazarProducto (array){
    let entrada = prompt ("¿Que articulo quieres reemplazar? Ejemplo: 5,1,Monitor ");
    let partes = entrada.split(",");

    array.splice(Number(partes[0]),Number(partes[1]),partes[2]);
    console.log(array);
}

function buscarProducto (array){

    let elemento = prompt("¿Que articulo quieres buscar?");
    let indice = array.indexOf(elemento);
    console.log(`El producto ${elemento} esta en la posicion ${indice}`);
}

function ordenarInventario (array){
   
    array.sort();
    console.log("Inventario ordenado alfabeticamente    ")
    console.log (array);
    
}
function mostrarCantidad(array) {

   console.log(`Tienes ${array.length} productos en total`);
   
    
}
menu();
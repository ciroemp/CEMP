///////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////
/////////////****    npm install prompt-sync      ****/////////////////
///////////////////////////////////////////////////////////////////////
////   Para descargar desde la terminal el modulo de prompot'sync  ////
///////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////
      ///                                                    \\\


const prompt = require("prompt-sync")({ sigint: true });
const Producto = require("./class/producto.js");
const Venta = require("./class/venta.js");

const productos = [];
const ventas = [];
let opcionMenu;

inicio(opcionMenu)

//Menu inicio
function inicio(opcionMenu) {
    console.log("\n=== GESTION DE INVENTARIO DE PRODUCTOS ===\n");
    console.log("1) Registrar producto");
    console.log("2) Registrar venta");
    console.log("3) Mostrar inventario");
    console.log("4) Mostrar historial de ventas");
    console.log("5) Salir\n");

    opcionMenu = prompt('Digita el número de una opción\n');
    switchMenu(opcionMenu)
}

    function switchMenu(opcionMenu) {
        let opcion;
        switch (opcionMenu) {
        case "1": //Registrar producto
        console.log("\n+++++++ INGRESO DE PRODUCTO ++++++\n")
            let nombre = prompt("Nombre del producto: ");
            let categoria = prompt("Categoria a la que pertenece: ");
            let precio = parseFloat(prompt("Precio Base: "));

            if (isNaN(precio) || precio < 0) {
                console.log("Precio inválido.");
                break;
            }

            // Validar que no exista un producto con el mismo nombre
            const yaExiste = productos.find(p => p.nombre === nombre);
            if (yaExiste) {
                console.log("Error: Ya existe un producto con ese nombre.");
                break;
            }

            const nuevoProducto = new Producto(nombre, categoria, precio);
            registrarProducto(nuevoProducto);
            console.log("\n*******  Producto registrado  *******");
            opcion = prompt("\n+++ Elija una opcion +++\n\n 1) Ingresar otro producto\n 2) Volver al menu principal\n ");
            menuDos(opcion)


            function menuDos(opcion) {
                switch (opcion) {
                    case "1":
                        switchMenu(opcionMenu = "1")
                        break;

                    case "2":
                        inicio()
                        break;
                    default:
                        console.log("Opción inválida.");
                        menuDos()
                        break;
                }

            }


        case "2": //Registrar venta
        console.log("\n+++++++ INGRESO DE VENTA ++++++\n")
            let productoVendido = prompt("Producto vendido: ");
            let cantidad = prompt("Cantidad: ")
            let cliente = prompt("Nombre del cliente: ")

            console.log("\n++++++   Venta agregada   ++++++");

            opcion = prompt("\n+++ Elija una opcion +++\n\n 1) Ingresar otra venta\n 2) Volver al menu principal\n ");
            menutre(opcion)            


            function menutre(opcion) {
                switch (opcion) {
                    case "1":
                        switchMenu(opcionMenu = "2")
                        break;

                    case "2":
                        inicio()
                        break;
                    default:
                        console.log("Opción inválida.");
                        menutre()
                        break;
                }

            }

           

            //Validaciones pendientes 
            break;

        case "3": //Mostrar inventario
            console.log("== INVENTARIO ==\n");
            listarInventario()



            /*Cita.listarCitas();*/
            //Debe llevar stock disponible

            /* VALIDACIONES APLICADAS EN REGISTRAR PRODUCTO: 
            ---No se puede registrar un producto con stock negativo. 
            ---No se debe permitir registrar dos productos con el mismo nombre.*/
            break;

        case "4":   //Mostrar historial de ventas
            console.log("== HISTORIAL DE VENTAS ==\n")

        case "5": //SALIR
            console.log("Saliendo del sistema...");
            process.exit(); 

        default:
            console.log("Opción inválida.");
            inicio()
            break;
        }
    }    






    function registrarProducto(producto) {
        productos.push(producto);
    }

    function registrarVenta(venta) {
        ventas.push(venta);
    }

    function listarInventario() {
        if (productos.length === 0) {
            console.log("No hay productos registrados.");
        } else {
            productos.forEach((p, i) => {
                console.log(`${i + 1}. ${p.nombre} - ${p.categoria} - $${p.precio}`);
            });
        }
    }

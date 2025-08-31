class Producto {
    constructor(nombre, categoria, precio, stock) {
        if (!nombre) throw new Error("El nombre del producto no puede estar vacío.");
        if (precio <= 0) throw new Error("El precio debe ser mayor que 0.");
        if (stock < 0) throw new Error("El stock no puede ser negativo.");

        this.nombre = nombre;
        this.categoria = categoria;
        this.precio = precio;
        this.stock = stock;
    }

    aplicarOperacionPrecio(fn) {
        return fn(this.precio);
    }

    reducirStock(cantidad) {
        if (cantidad > this.stock) throw new Error("No hay suficiente stock.");
        this.stock -= cantidad;
    }
}

module.exports = Producto;
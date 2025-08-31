class Venta {
    constructor(producto, cantidad, cliente, esMayorista) {
        this.producto = producto;
        this.cantidad = cantidad;
        this.cliente = cliente;
        this.esMayorista = esMayorista;
        this.total = this.calcularTotal();
    }

    calcularTotal() {
        let precioUnitario = this.producto.precio;

        if (this.esMayorista) {
            precioUnitario = descuentoMayorista(precioUnitario);
        }

        let subtotal = precioUnitario * this.cantidad;
        return aplicarImpuesto(subtotal);
    }
}
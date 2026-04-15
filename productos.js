const txtNombre = document.getElementById('nombre');
const txtCategoria = document.getElementById('categoria');
const txtPrecioC = document.getElementById('precioC');
const txtPrecioV = document.getElementById('precioV');
const txtCantidad = document.getElementById('cantidad');
const btnRegistrar = document.getElementById('registrar');
const Productos = document.getElementById('Productos');
const mensaje = document.getElementById('mensaje');

let contador = 0;
let ValorInventario = 0;
let GananciaPotencial = 0;
let MayorValor = 0;
let NombreMayorValor = '';

btnRegistrar.addEventListener('click', agregarRegistro);

function agregarRegistro() {
    const Nombre = txtNombre.value.trim();
    const Categoria = txtCategoria.value.trim();
    const PrecioCompra = parseFloat(txtPrecioC.value);
    const PrecioVenta = parseFloat(txtPrecioV.value);
    const Cantidad = parseFloat(txtCantidad.value);

    if(Nombre === '' || Categoria === '' || isNaN(PrecioCompra) || isNaN(PrecioVenta) || isNaN(Cantidad)) {
        mensaje.textContent = '⚠️ Por favor, complete todos los campos.';
        return;
    }
    if(PrecioCompra < 0 || PrecioVenta < 0 || Cantidad < 0) {
        mensaje.textContent = '⚠️ Solo se aceptan valores positivos';
        return;
    }

    mensaje.textContent = '';
    
    contador++;
    let Total = PrecioVenta * Cantidad; 
    GananciaPotencial += (PrecioVenta * Cantidad);
    ValorInventario += (PrecioCompra * Cantidad);
    if(Total > MayorValor) {
        MayorValor = Total;
        NombreMayorValor = Nombre;
    }

    document.getElementById('valorInventario').textContent = `$${ValorInventario.toFixed(2)}`;
    document.getElementById('gananciaPotencial').textContent = `$${GananciaPotencial.toFixed(2)}`;
    document.getElementById('mayorValor').textContent = `${NombreMayorValor} ($${MayorValor.toFixed(2)})`;

    const fila = document.createElement('tr');
    fila.innerHTML = `
        <td>${contador}</td>
        <td>${Nombre}</td>
        <td>${Categoria}</td>
        <td>${PrecioCompra.toFixed(2)}</td>
        <td>${PrecioVenta.toFixed(2)}</td>
        <td>${Cantidad.toFixed(0)}</td>
        <td>${Total.toFixed(2)}</td>
    `;
    Productos.appendChild(fila);
    LimpiarCampos();
}

function LimpiarCampos() {
    txtNombre.value = '';
    txtCategoria.value = '';
    txtPrecioC.value = '';
    txtPrecioV.value = '';
    txtCantidad.value = '';
    txtNombre.focus();
}
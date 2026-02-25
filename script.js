let ventas = JSON.parse(localStorage.getItem("ventasDia")) || [];
let totalProductos = 0;
let totalDinero = 0;

function actualizarPantalla() {
    totalProductos = 0;
    totalDinero = 0;

    const historial = document.getElementById("historial");
    historial.innerHTML = "";

    ventas.forEach((venta, index) => {
        totalProductos += venta.cantidad;
        totalDinero += venta.total;

        const li = document.createElement("li");
        li.textContent = `${venta.nombre} x${venta.cantidad} = $${venta.total}`;
        historial.appendChild(li);
    });

    document.getElementById("totalProductos").textContent = totalProductos;
    document.getElementById("totalDinero").textContent = totalDinero;

    localStorage.setItem("ventasDia", JSON.stringify(ventas));
}

function agregarVenta() {
    const select = document.getElementById("producto");
    const nombre = select.options[select.selectedIndex].text;
    const precio = parseFloat(select.value);
    const cantidad = parseInt(document.getElementById("cantidad").value);

    if (!cantidad || cantidad <= 0) {
        alert("Ingresa una cantidad válida");
        return;
    }

    const total = precio * cantidad;

    ventas.push({
        nombre: nombre,
        cantidad: cantidad,
        total: total
    });

    document.getElementById("cantidad").value = "";
    actualizarPantalla();
}

function cancelarUltimaVenta() {
    if (ventas.length === 0) {
        alert("No hay ventas para cancelar");
        return;
    }

    ventas.pop();
    actualizarPantalla();
}

function nuevoDia() {
    if (confirm("¿Seguro que deseas iniciar un nuevo día?")) {
        guardarHistorialDia();
        ventas = [];
        localStorage.removeItem("ventasDia");
        actualizarPantalla();
    }
}

function guardarHistorialDia() {
    const fecha = new Date().toLocaleDateString();
    let historialGeneral = JSON.parse(localStorage.getItem("historialGeneral")) || [];

    historialGeneral.push({
        fecha: fecha,
        totalProductos: totalProductos,
        totalDinero: totalDinero
    });

    localStorage.setItem("historialGeneral", JSON.stringify(historialGeneral));
}

function descargarReporte() {
    let texto = "REPORTE DE VENTAS - TACOS EL VAQUERO\n\n";
    texto += "---------------------------------\n";

    ventas.forEach(venta => {
        texto += `${venta.nombre} x${venta.cantidad} = $${venta.total}\n`;
    });

    texto += "\n---------------------------------\n";
    texto += `Total Productos: ${totalProductos}\n`;
    texto += `Total Dinero: $${totalDinero}\n`;

    const blob = new Blob([texto], { type: "text/plain" });
    const enlace = document.createElement("a");
    enlace.href = URL.createObjectURL(blob);
    enlace.download = "reporte_tacos.txt";
    enlace.click();
}

actualizarPantalla();
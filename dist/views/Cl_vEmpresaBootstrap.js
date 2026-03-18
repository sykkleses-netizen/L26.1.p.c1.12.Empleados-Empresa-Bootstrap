export default class Cl_vEmpresaBootstrap {
    lblHombres;
    lblMujeres;
    btNuevoEmpleado;
    vista;
    lblRegistros;
    constructor() {
        this.vista = document.getElementById("body");
        this.btNuevoEmpleado = document.getElementById("body_btNuevoEmpleado");
        this.lblHombres = document.getElementById("body_lblHombres");
        this.lblMujeres = document.getElementById("body_lblMujeres");
        this.lblRegistros = document.getElementById("body_lblRegistros");
        this.mostrar();
    }
    onNuevoEmpleado(callback) {
        this.btNuevoEmpleado.onclick = () => callback();
    }
    reportarHombres(cantidad) {
        this.lblHombres.innerHTML = `${cantidad}`;
    }
    reportarMujeres(porcentaje) {
        this.lblMujeres.innerHTML = `${porcentaje.toFixed(2)}%`;
    }
    reportarRegistros(cantidad) {
        this.lblRegistros.innerHTML = `${cantidad}`;
    }
    mostrar() {
        if (this.vista === null)
            return;
        this.vista.hidden = false;
    }
    ocultar() {
        if (this.vista === null)
            return;
        this.vista.hidden = true;
    }
}
//# sourceMappingURL=Cl_vEmpresaBootstrap.js.map
import Cl_mEmpresa from "../models/Cl_mEmpresa.js";
export default class Cl_cEmpresa {
    mEmpresa = new Cl_mEmpresa();
    vEmpresa;
    cEmpleado;
    constructor(vistaEmpresa, controladorEmpleado) {
        this.vEmpresa = vistaEmpresa;
        this.cEmpleado = controladorEmpleado;
        this.vEmpresa.onNuevoEmpleado(() => this.nuevoEmpleado());
    }
    nuevoEmpleado() {
        this.cEmpleado.solicitarEmpleado((empleado) => {
            if (empleado !== null) {
                this.mEmpresa.procesarEmpleado(empleado);
                this.vEmpresa.reportarHombres(this.mEmpresa.cantidadHombres());
                this.vEmpresa.reportarMujeres(this.mEmpresa.porcentajeMujer());
                this.vEmpresa.reportarRegistros(this.mEmpresa.registro());
            }
            this.cEmpleado.ocultar();
            document.querySelectorAll('.modal-backdrop').forEach(el => el.remove());
            document.body.classList.remove('modal-open');
            document.body.style.paddingRight = '';
        });
    }
}
//# sourceMappingURL=Cl_cEmpresa.js.map
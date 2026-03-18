import Cl_mEmpleado from "../models/Cl_mEmpleado.js";
export default class Cl_cEmpleado {
    vista;
    callback;
    constructor(vista) {
        this.vista = vista;
        this.vista.onAceptar(() => this.btAceptarOnClick());
        this.vista.onCancelar(() => this.btCancelaroOnClick());
    }
    solicitarEmpleado(callback) {
        this.callback = callback;
        this.vista.mostrar();
    }
    ocultar() {
        this.vista.ocultar();
    }
    btCancelaroOnClick() {
        this.callback(null);
        this.vista.ocultar();
    }
    btAceptarOnClick() {
        this.callback(new Cl_mEmpleado(this.vista.nombre, this.vista.sexo));
        this.vista.ocultar();
    }
}
//# sourceMappingURL=Cl_cEmpleado.js.map
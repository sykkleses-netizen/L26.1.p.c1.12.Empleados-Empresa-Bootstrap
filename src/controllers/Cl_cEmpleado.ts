import Cl_mEmpleado from "../models/Cl_mEmpleado.js";
import { I_vEmpleado } from "../interfaces/I_vEmpleado.js";

export default class Cl_cEmpleado {
    private vista: I_vEmpleado;
    private callback!: (empleado: Cl_mEmpleado | null) => void;
    constructor(vista: I_vEmpleado) {
        this.vista = vista;
        this.vista.onAceptar(() => this.btAceptarOnClick());
        this.vista.onCancelar(() => this.btCancelaroOnClick());
    }

    solicitarEmpleado(callback: (empleado: Cl_mEmpleado | null) => void): void {
        this.callback = callback;
        this.vista.mostrar();
    }    

    ocultar() {
        this.vista.ocultar();
    }

    private btCancelaroOnClick(): void {
        this.callback(null);
        this.vista.ocultar();
    }
    
    private btAceptarOnClick(): void {
        this.callback(new Cl_mEmpleado( this.vista.nombre, this.vista.sexo));
        this.vista.ocultar();
    }
}
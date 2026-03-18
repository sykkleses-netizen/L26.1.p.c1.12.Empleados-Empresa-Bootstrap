import { I_vEmpleado } from "../interfaces/I_vEmpleado.js";
declare var bootstrap: any;

export default class Cl_vEmpleadoBootstrap implements I_vEmpleado {
    inNombre: HTMLInputElement;
    inSexo: HTMLInputElement;
    btCancelar: HTMLButtonElement;
    btAceptar: HTMLButtonElement;
    vista: HTMLElement;
    modal: any;

    constructor() {
        this.vista = document.getElementById("empleado") as HTMLElement;
        this.inNombre = document.getElementById("empleado_inNombre",) as HTMLInputElement;
        this.inSexo = document.getElementById("empleado_inSexo",) as HTMLInputElement;
        this.btCancelar = document.getElementById("empleado_btCancelar",) as HTMLButtonElement;
        this.btAceptar = document.getElementById("empleado_btAceptar",) as HTMLButtonElement;
        
        const elementoModal = document.getElementById("empleado") as HTMLElement;
        this.modal = new bootstrap.Modal(elementoModal);
        this.mostrar();
    }

    get nombre(): string {
        return this.inNombre.value;
    }

    get sexo(): string {
        return this.inSexo.value;
    }

    onAceptar(callback: () => void): void {
        this.btAceptar.onclick = () => callback();
    }

    onCancelar(callback: () => void): void {
        this.btCancelar.onclick = () => callback();
    }

    mostrar(): void {
        this.inNombre.value = "";
        this.inSexo.value = "";
        this.modal.show();
    }
    
    ocultar(): void {
        this.modal.hide();
    }    
}
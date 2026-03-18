import { I_vEmpresa } from "../interfaces/I_vEmpresa.js";

export default class Cl_vEmpresaBootstrap implements I_vEmpresa {
    private lblHombres: HTMLInputElement;
    private lblMujeres: HTMLInputElement;
    private btNuevoEmpleado: HTMLButtonElement;
    private vista: HTMLElement | null;
    private lblRegistros: HTMLInputElement;

    constructor() {
        this.vista = document.getElementById("body");
        this.btNuevoEmpleado = document.getElementById("body_btNuevoEmpleado") as HTMLButtonElement;
        this.lblHombres = document.getElementById("body_lblHombres") as HTMLInputElement;
        this.lblMujeres = document.getElementById("body_lblMujeres") as HTMLInputElement;
        this.lblRegistros = document.getElementById("body_lblRegistros") as HTMLInputElement;
        this.mostrar();
    }

    onNuevoEmpleado(callback: () => void): void {
        this.btNuevoEmpleado.onclick = () => callback();
    }

    reportarHombres(cantidad: number): void {
        this.lblHombres!.innerHTML = `${cantidad}`;
    }

    reportarMujeres(porcentaje: number): void {
        this.lblMujeres!.innerHTML = `${porcentaje.toFixed(2)}%`;
    }

    reportarRegistros(cantidad: number): void {
        this.lblRegistros!.innerHTML = `${cantidad}`;
    }

    mostrar(): void {
        if (this.vista === null) return;
        this.vista.hidden = false;
    }

    ocultar(): void {
        if (this.vista === null) return;
        this.vista.hidden = true;
    }
}
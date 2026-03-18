export default class Cl_vEmpresa {
    lblHombres: HTMLInputElement;
    lblMujeres: HTMLInputElement;
    btNuevoEmpleado: HTMLButtonElement;
    vista: HTMLElement | null;
    lblRegistros: HTMLInputElement;

    constructor() {
        this.vista = document.getElementById("body");
        this.btNuevoEmpleado = document.getElementById("body_btNuevoEmpleado") as HTMLButtonElement;
        this.lblHombres = document.getElementById("body_lblHombres") as HTMLInputElement;
        this.lblMujeres = document.getElementById("body_lblMujeres") as HTMLInputElement;
        this.lblRegistros = document.getElementById("body_lblRegistros") as HTMLInputElement;
        this.mostrar();
    }

    reportarHombres({ cantidad }: { cantidad: number }): void {
        this.lblHombres!.innerHTML = `${cantidad}`;
    }

    reportarMujeres({ porcentaje }: { porcentaje: number }): void {
        this.lblMujeres!.innerHTML = `${porcentaje.toFixed(2)}%`;
    }

    reportarRegistros({ cantidad }: { cantidad: number }): void {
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
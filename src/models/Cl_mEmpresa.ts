import Cl_mEpleado from "./Cl_mEmpleado.js";

export default class Cl_mEmpresa {
    private contHombres: number = 0;
    private contMujeres: number = 0;
    private contTotalEmpleado: number = 0;

    constructor() {}

    procesarEmpleado(empleado: Cl_mEpleado) : void {
        if (empleado.sexo === "M"){
            this.contHombres++;
        }
        else if(empleado.sexo === "F") {
            this.contMujeres++;
        }
        const totalEmpleado = this.contHombres + this.contMujeres;
        this.contTotalEmpleado = totalEmpleado;
    }
    cantidadHombres(): number {
        return this.contHombres;
    }
    porcentajeMujer(): number {
        if (this.contTotalEmpleado === 0) {
            return 0;
        }
        return (this.contMujeres / this.contTotalEmpleado) * 100;
}
registro(): number {
    return this.contTotalEmpleado;
}
}

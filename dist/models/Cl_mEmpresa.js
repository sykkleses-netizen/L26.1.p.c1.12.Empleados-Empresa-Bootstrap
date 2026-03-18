export default class Cl_mEmpresa {
    contHombres = 0;
    contMujeres = 0;
    contTotalEmpleado = 0;
    constructor() { }
    procesarEmpleado(empleado) {
        if (empleado.sexo === "M") {
            this.contHombres++;
        }
        else if (empleado.sexo === "F") {
            this.contMujeres++;
        }
        const totalEmpleado = this.contHombres + this.contMujeres;
        this.contTotalEmpleado = totalEmpleado;
    }
    cantidadHombres() {
        return this.contHombres;
    }
    porcentajeMujer() {
        if (this.contTotalEmpleado === 0) {
            return 0;
        }
        return (this.contMujeres / this.contTotalEmpleado) * 100;
    }
    registro() {
        return this.contTotalEmpleado;
    }
}
//# sourceMappingURL=Cl_mEmpresa.js.map
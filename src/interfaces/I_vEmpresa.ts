export interface I_vEmpresa {
    onNuevoEmpleado(callback: () => void): void;
    reportarHombres(cantidad: number): void;
    reportarMujeres(porcentaje: number): void;
    reportarRegistros(cantidad: number): void;
    mostrar(): void;
    ocultar(): void;
}
export default class Cl_vGroup {
    btProcesarPersona;
    lblCantPersonas;
    lblCantMujeres;
    lblCantHombres;
    lblNombreMayor;
    lblEdadMayor;
    constructor() {
        this.lblCantPersonas = document.getElementById("body_lblCantPersonas");
        this.lblCantMujeres = document.getElementById("body_lblCantMujeres");
        this.lblCantHombres = document.getElementById("body_lblCantHombres");
        this.lblNombreMayor = document.getElementById("body_lblMayorNombre");
        this.lblEdadMayor = document.getElementById("body_lblMayorEdad");
        this.btProcesarPersona = document.getElementById("body_btProcesarPersona");
    }
    reportar({ grupo }) {
        this.lblCantPersonas.innerHTML = `${grupo.cantPersonas}`;
        this.lblCantMujeres.innerHTML = `${grupo.cantMujeres}`;
        this.lblCantHombres.innerHTML = `${grupo.cantHombres}`;
        this.lblNombreMayor.innerHTML = `${grupo.nombreMayor}`;
        this.lblEdadMayor.innerHTML = `${grupo.edadMayor}`;
    }
}
//# sourceMappingURL=Cl_vGrupo.js.map
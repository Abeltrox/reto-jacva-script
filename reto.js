const perfilBasico = {
    nombre: "Ana",
    apellido: "Torres",
    email: "ana@email.com",
    ciudad: "Bogotá",
    pais: "Colombia"
};

const perfilExtendido = {
    email: "ana.torres@email.com",
    telefono: "3001234567",
    ciudad: "Medellín",
    pais: "Colombia",
    ocupacion: "Desarrolladora"
};

const perfilFinal = {
    ...perfilBasico,
    ...perfilExtendido
};

const { nombre, ciudad } = perfilFinal;

console.log("Perfil Básico:", perfilBasico);
console.log("Perfil Extendido:", perfilExtendido);
console.log("Perfil Final:", perfilFinal);

console.log(`Usuario: ${nombre} ${perfilBasico.apellido} — Ubicación: ${ciudad}`);
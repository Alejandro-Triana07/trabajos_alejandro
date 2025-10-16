"use strict";
class Biblioteca {
    constructor() {
        this.publicaciones = [];
        this.lectores = [];
    }
    registrarLibro(titulo, autor, anio, paginas, genero) {
        this.publicaciones.push({
            titulo,
            autor,
            anio,
            tipo: "libro",
            disponible: true,
            paginas,
            genero
        });
    }
    registrarRevista(titulo, autor, anio, numeroEdicion, mesPublicacion) {
        this.publicaciones.push({
            titulo,
            autor,
            anio,
            tipo: "revista",
            disponible: true,
            numeroEdicion,
            mesPublicacion
        });
    }
    registrarLector(nombre, id) {
        this.lectores.push({ nombre, id, prestamos: [] });
    }
    prestar(titulo, idLector) {
        const publicacion = this.publicaciones.find(p => p.titulo === titulo);
        const lector = this.lectores.find(l => l.id === idLector);
        if (!publicacion) {
            console.log(`no existe la publicación "${titulo}".`);
            return;
        }
        if (!lector) {
            console.log(`no existe el lector con ID ${idLector}.`);
            return;
        }
        if (publicacion.disponible) {
            publicacion.disponible = false;
            lector.prestamos.push(publicacion.titulo);
            console.log(`${lector.nombre} ha prestado "${titulo}".`);
        }
        else {
            console.log(`${lector.nombre} intentó prestar "${titulo}", pero no está disponible.`);
        }
    }
    devolver(titulo, idLector) {
        const publicacion = this.publicaciones.find(p => p.titulo === titulo);
        const lector = this.lectores.find(l => l.id === idLector);
        if (!publicacion || !lector) {
            console.log(` el lector o la publicación no se encontraron.`);
            return;
        }
        try {
            const index = lector.prestamos.indexOf(titulo);
            if (index === -1)
                throw new Error(`el lector ${lector.nombre} no tiene prestado "${titulo}".`);
            lector.prestamos.splice(index, 1);
            publicacion.disponible = true;
            console.log(`${lector.nombre} devolvió "${titulo}".`);
        }
        catch (error) {
            console.log(`${error.message}`);
        }
    }
    buscarPorTitulo(titulo) {
        const pub = this.publicaciones.find(p => p.titulo.toLowerCase() === titulo.toLowerCase());
        if (pub) {
            console.log(`resultado: "${pub.titulo}" - ${pub.autor} (${pub.anio}) | disponible: ${pub.disponible ? "sí" : "no"}`);
        }
        else {
            console.log(`no se encontró ninguna publicación con el título "${titulo}".`);
        }
    }
    mostrarPublicaciones() {
        console.log("publicaciones");
        this.publicaciones.forEach(pub => {
            if (pub.tipo === "libro") {
                console.log(`libro: "${pub.titulo}" - ${pub.autor} (${pub.anio}) | género: ${pub.genero} | disponible: ${pub.disponible ? "sí" : "no"}`);
            }
            else {
                console.log(`revista: "${pub.titulo}" - ${pub.autor} (${pub.anio}) | edición ${pub.numeroEdicion} - mes: ${pub.mesPublicacion} | disponible: ${pub.disponible ? "sí" : "no"}`);
            }
        });
    }
    mostrarLectores() {
        console.log("lectores");
        this.lectores.forEach(l => {
            console.log(`lector: ${l.nombre}`);
            if (l.prestamos.length > 0) {
                console.log(`- prestó: ${l.prestamos.join(", ")}`);
            }
            else {
                console.log(`- prestó: (ninguno)`);
            }
        });
    }
}
const biblioteca = new Biblioteca();
biblioteca.registrarLibro("El Hobbit", "J.R.R. Tolkien", 1937, 310, "Fantasía");
biblioteca.registrarLibro("Cien Años de Soledad", "Gabriel García Márquez", 1967, 417, "Realismo Mágico");
biblioteca.registrarRevista("National Geographic", "Varios", 2024, 320, "Octubre");
biblioteca.registrarLector("Ana", 1);
biblioteca.registrarLector("Luis", 2);
biblioteca.prestar("El Hobbit", 1);
biblioteca.prestar("National Geographic", 1);
biblioteca.prestar("El Hobbit", 2);
biblioteca.devolver("El Hobbit", 2);
biblioteca.devolver("El Hobbit", 1);
biblioteca.buscarPorTitulo("El Hobbit");
biblioteca.mostrarPublicaciones();
biblioteca.mostrarLectores();

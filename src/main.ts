class Biblioteca {
  private publicaciones: {
    titulo: string;
    autor: string;
    anio: number;
    tipo: "libro" | "revista";
    disponible: boolean;
    paginas?: number;
    genero?: string;
    numeroEdicion?: number;
    mesPublicacion?: string;
  }[] = [];

  private lectores: {
    nombre: string;
    id: number;
    prestamos: string[];
  }[] = [];

  registrarLibro(titulo: string, autor: string, anio: number, paginas: number, genero: string): void {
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

  registrarRevista(titulo: string, autor: string, anio: number, numeroEdicion: number, mesPublicacion: string): void {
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

  registrarLector(nombre: string, id: number): void {
    this.lectores.push({ nombre, id, prestamos: [] });
  }

  prestar(titulo: string, idLector: number): void {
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
    } else {
      console.log(`${lector.nombre} intentó prestar "${titulo}", pero no está disponible.`);
    }
  }

  devolver(titulo: string, idLector: number): void {
    const publicacion = this.publicaciones.find(p => p.titulo === titulo);
    const lector = this.lectores.find(l => l.id === idLector);

    if (!publicacion || !lector) {
      console.log(` el lector o la publicación no se encontraron.`);
      return;
    }

    try {
      const index = lector.prestamos.indexOf(titulo);
      if (index === -1) throw new Error(`el lector ${lector.nombre} no tiene prestado "${titulo}".`);

      lector.prestamos.splice(index, 1);
      publicacion.disponible = true;
      console.log(`${lector.nombre} devolvió "${titulo}".`);
    } catch (error) {
      console.log(`${(error as Error).message}`);
    }
  }

  buscarPorTitulo(titulo: string): void {
    const pub = this.publicaciones.find(p => p.titulo.toLowerCase() === titulo.toLowerCase());
    if (pub) {
      console.log(`resultado: "${pub.titulo}" - ${pub.autor} (${pub.anio}) | disponible: ${pub.disponible ? "sí" : "no"}`);
    } else {
      console.log(`no se encontró ninguna publicación con el título "${titulo}".`);
    }
  }

  mostrarPublicaciones(): void {
    console.log("publicaciones");
    this.publicaciones.forEach(pub => {
      if (pub.tipo === "libro") {
        console.log(
          `libro: "${pub.titulo}" - ${pub.autor} (${pub.anio}) | género: ${pub.genero} | disponible: ${pub.disponible ? "sí" : "no"}`
        );
      } else {
        console.log(
          `revista: "${pub.titulo}" - ${pub.autor} (${pub.anio}) | edición ${pub.numeroEdicion} - mes: ${pub.mesPublicacion} | disponible: ${pub.disponible ? "sí" : "no"}`
        );
      }
    });
  }

  mostrarLectores(): void {
    console.log("lectores");
    this.lectores.forEach(l => {
      console.log(`lector: ${l.nombre}`);
      if (l.prestamos.length > 0) {
        console.log(`- prestó: ${l.prestamos.join(", ")}`);
      } else {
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

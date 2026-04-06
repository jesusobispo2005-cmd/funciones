function trifuerza(n) {
  const anchoTotal = (2 * n - 1) * 2 + 1;
  let resultado = "";

  // Triángulo de arriba
  for (let i = 1; i <= n; i++) {
    let estrellas = "*".repeat(2 * i - 1);
    let espacios = " ".repeat((anchoTotal - estrellas.length) / 2);
    resultado += espacios + estrellas + "\n";
  }

  // Triángulos de abajo
  for (let i = 1; i <= n; i++) {
    let lado = "*".repeat(2 * i - 1);
    let centro = " ".repeat(2 * (n - i) + 1);

    let linea = lado + centro + lado;
    let espacios = " ".repeat((anchoTotal - linea.length) / 2);

    resultado += espacios + linea + "\n";
  }

  document.getElementById("salida").textContent = resultado;
}

// Ejecutar
trifuerza(2);
function numeroAleatorio(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

export function colorAleatorio() {
  const r = numeroAleatorio(0, 255)
  const g = numeroAleatorio(0, 255)
  const b = numeroAleatorio(0, 255)

  return `rgb(${r}, ${g}, ${b})`
}


const CARACTERES =
  'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+-='

export function generarPassword(longitud) {
  let password = ''
  for (let i = 0; i < longitud; i++) {
    password += CARACTERES[numeroAleatorio(0, CARACTERES.length - 1)]
  }
  return password
}

// Recibe una operación con los elementos separados por espacios: "2 + 3 X 4"
export function calcular(operacion) {
  const elementos = operacion.split(' ')

  // Primero multiplicaciones y divisiones
  for (let i = 1; i < elementos.length; i += 2) {
    if (elementos[i] === 'X' || elementos[i] === '/') {
      const izquierda = Number(elementos[i - 1])
      const derecha = Number(elementos[i + 1])
      const resultado = elementos[i] === 'X' ? izquierda * derecha : izquierda / derecha

      elementos.splice(i - 1, 3, resultado)
      i -= 2
    }
  }

  // Después sumas y restas
  let resultado = Number(elementos[0])
  for (let i = 1; i < elementos.length; i += 2) {
    const numero = Number(elementos[i + 1])
    if (elementos[i] === '+') resultado += numero
    if (elementos[i] === '-') resultado -= numero
  }

  return resultado
}

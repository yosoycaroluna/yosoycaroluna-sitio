// UNICO calculo en JavaScript: lo usan el servidor y las paginas de todos los idiomas.
// test/numeros.py comprueba los 366 nacimientos contra numerologia.py.
const dig = (...xs) => [...xs.join('')].reduce((a, c) => a + Number(c), 0);
export function reducir(n) { while (n > 9 && n !== 11 && n !== 22 && n !== 33) n = dig(n); return n; }
export const anioPersonal = (d, m) => reducir(dig(d, m, 2027));
export const etiqueta = n => ({ 11: '11/2', 22: '22/4', 33: '33/6' })[n] || String(n);

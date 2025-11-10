export function chiffrementCesar(chaine, decalage) {
  return chaine
    .split('')
    .map(char => decalerCaractere(char, decalage))
    .join('');
}

function decalerCaractere(char, decalage) {
  if (!estLettre(char)) {
    return char;
  }

  const code = char.charCodeAt(0);
  const base = estMajuscule(char) ? 65 : 97;
  
  const position = code - base;
  const nouvellePosition = (position + decalage) % 26;
  const positionAjustee = nouvellePosition < 0 ? nouvellePosition + 26 : nouvellePosition;
  
  return String.fromCharCode(base + positionAjustee);
}

function estLettre(char) {
  return /[a-zA-Z]/.test(char);
}

function estMajuscule(char) {
  return char === char.toUpperCase();
}

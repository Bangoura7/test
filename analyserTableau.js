export function analyserTableau(tableau) {
  if (tableau.length === 0) {
    return {
      moyenne: 0,
      min: 0,
      max: 0,
      longueur: 0
    };
  }

  const somme = tableau.reduce((acc, num) => acc + num, 0);
  
  return {
    moyenne: somme / tableau.length,
    min: Math.min(...tableau),
    max: Math.max(...tableau),
    longueur: tableau.length
  };
}

import { calculatrice } from './calculatrice';

describe('calculatrice.additionner', () => {
  test('additionne deux nombres positifs', () => {
    expect(calculatrice.additionner(2, 3)).toBe(5);
  });

  test('additionne des nombres négatifs', () => {
    expect(calculatrice.additionner(-2, -3)).toBe(-5);
  });
});

describe('calculatrice.soustraire', () => {
  test('soustrait deux nombres', () => {
    expect(calculatrice.soustraire(5, 3)).toBe(2);
  });

  test('soustrait avec résultat négatif', () => {
    expect(calculatrice.soustraire(3, 5)).toBe(-2);
  });
});

describe('calculatrice.diviser', () => {
  test('divise deux nombres', () => {
    expect(calculatrice.diviser(10, 2)).toBe(5);
  });

  test('divise avec résultat décimal', () => {
    expect(calculatrice.diviser(10, 3)).toBeCloseTo(3.333, 2);
  });
});

describe('calculatrice.multiplier', () => {
  test('multiplie deux nombres positifs', () => {
    expect(calculatrice.multiplier(3, 4)).toBe(12);
  });

  test('multiplie par zéro', () => {
    expect(calculatrice.multiplier(5, 0)).toBe(0);
  });

  test('multiplie des nombres négatifs', () => {
    expect(calculatrice.multiplier(-3, -4)).toBe(12);
  });
});

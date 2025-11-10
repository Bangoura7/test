import { analyserTableau } from './analyserTableau';

test('analyse un tableau de nombres', () => {
  const objet = analyserTableau([1, 8, 3, 4, 2, 6]);
  expect(objet).toEqual({
    moyenne: 4,
    min: 1,
    max: 8,
    longueur: 6
  });
});

test('gère un tableau avec un seul élément', () => {
  const objet = analyserTableau([5]);
  expect(objet).toEqual({
    moyenne: 5,
    min: 5,
    max: 5,
    longueur: 1
  });
});

test('gère un tableau vide', () => {
  const objet = analyserTableau([]);
  expect(objet).toEqual({
    moyenne: 0,
    min: 0,
    max: 0,
    longueur: 0
  });
});

test('gère des nombres négatifs', () => {
  const objet = analyserTableau([-1, -5, -3]);
  expect(objet).toEqual({
    moyenne: -3,
    min: -5,
    max: -1,
    longueur: 3
  });
});

test('calcule correctement la moyenne avec décimales', () => {
  const objet = analyserTableau([1, 2, 3]);
  expect(objet.moyenne).toBe(2);
});

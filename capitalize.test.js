import { capitalize } from './capitalize';

test('capitalise le premier caractère', () => {
  expect(capitalize('hello')).toBe('Hello');
});

test('capitalise une chaîne déjà capitalisée', () => {
  expect(capitalize('Hello')).toBe('Hello');
});

test('gère une chaîne vide', () => {
  expect(capitalize('')).toBe('');
});

test('capitalise un seul caractère', () => {
  expect(capitalize('a')).toBe('A');
});

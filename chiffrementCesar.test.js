import { chiffrementCesar } from './chiffrementCesar';

test('décale les lettres de base', () => {
  expect(chiffrementCesar('abc', 3)).toBe('def');
});

test('gère l\'encapsulation de z à a', () => {
  expect(chiffrementCesar('xyz', 3)).toBe('abc');
});

test('préserve la casse', () => {
  expect(chiffrementCesar('HeLLo', 3)).toBe('KhOOr');
});

test('préserve la ponctuation et les espaces', () => {
  expect(chiffrementCesar('Hello, World!', 3)).toBe('Khoor, Zruog!');
});

test('gère un décalage négatif', () => {
  expect(chiffrementCesar('abc', -3)).toBe('xyz');
});

test('gère une chaîne vide', () => {
  expect(chiffrementCesar('', 3)).toBe('');
});

test('gère uniquement des caractères spéciaux', () => {
  expect(chiffrementCesar('123 !@#', 5)).toBe('123 !@#');
});

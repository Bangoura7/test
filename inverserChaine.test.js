import { inverserChaine } from './inverserChaine';

test('inverse une chaîne simple', () => {
  expect(inverserChaine('hello')).toBe('olleh');
});

test('inverse une chaîne vide', () => {
  expect(inverserChaine('')).toBe('');
});

test('inverse une chaîne avec espaces', () => {
  expect(inverserChaine('hello world')).toBe('dlrow olleh');
});

test('inverse un seul caractère', () => {
  expect(inverserChaine('a')).toBe('a');
});

export function validateBinary(binary: string): string {
  if (binary.length === 0) {
    return 'Digite um número binário.';
  }

  if (binary.length > 8) {
    return 'Digite no máximo 8 dígitos.';
  }

  for (let index = 0; index < binary.length; index += 1) {
    const currentCharacter = binary[index];

    if (currentCharacter !== '0' && currentCharacter !== '1') {
      return 'Digite apenas 0 e 1.';
    }
  }

  return '';
}

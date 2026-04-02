export function binaryToDecimal(binary: string): number {
  let decimalValue = 0;

  for (let index = 0; index < binary.length; index += 1) {
    const currentDigit = binary[index];
    const exponent = binary.length - 1 - index;

    if (currentDigit === '1') {
      decimalValue += 2 ** exponent;
    }
  }

  return decimalValue;
}

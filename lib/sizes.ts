/**
 * The `sizes` of a picture on a phone. A phone with 3 dots for every pixel gets the picture made for 2:
 * nobody sees the difference, and the file is about half as big.
 */
export const onPhone = (width: number, unit: 'px' | 'vw' = 'px') => `(min-resolution: 2.5dppx) ${Math.round((width * 2) / 3)}${unit}, ${width}${unit}`;

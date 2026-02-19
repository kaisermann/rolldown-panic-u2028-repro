/**
 * Removes invisible/zero-width characters from a string.
 * Used to sanitize text for spam detection and clean display.
 *
 * Based on https://github.com/xpl/printable-characters
 */
export function removeInvisibleCharacters(input) {
  const ansiEscapeCode =
    '[\u001b\u009b][[()#;?]*(?:[0-9]{1,4}(?:;[0-9]{0,4})*)?[0-9A-PRZcf-nqry=><]'

  // Character class containing zero-width and invisible Unicode characters
  // Including U+2028 (LINE SEPARATOR) and U+2029 (PARAGRAPH SEPARATOR)
  const zeroWidthCharacter =
    '\u0000-\u0008\u000B-\u0019\u001b\u009b\u00ad\u200b\u2028\u2029\ufeff\ufe00-\ufe0f'

  const pattern = new RegExp(
    `(?:${ansiEscapeCode})|[${zeroWidthCharacter}]`,
    'g',
  )

  return input.replace(pattern, '')
}

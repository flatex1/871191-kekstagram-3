const isWithinLength = (string, maxLength) => string.length <= maxLength;

const isPalindrome = (string) => {
  const normalizedString = string.replaceAll(' ', '').toLowerCase();
  return normalizedString === normalizedString.split('').reverse().join('');
};

const extractDigits = (value) => {
  const digits = String(value).replace(/\D/g, '');
  return digits ? Number(digits) : NaN;
};

export { isWithinLength, isPalindrome, extractDigits };

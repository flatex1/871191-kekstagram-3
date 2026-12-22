const isWithinLength = (string, maxLength) => string.length <= maxLength;

const isPalindrome = (string) => {
  const normalizedString = string.replaceAll(' ', '').toLowerCase();
  return normalizedString === normalizedString.split('').reverse().join('');
};

const extractDigits = (value) => {
  const digits = String(value).replace(/\D/g, '');
  return digits ? Number(digits) : NaN;
};

const toMinutes = (time) => {
  const [hours, minutes] = time.split(':').map(Number);
  return hours * 60 + minutes;
};

const isMeetingWithinWorkday = (workStart, workEnd, meetingStart, duration) =>
  toMinutes(meetingStart) >= toMinutes(workStart) &&
  toMinutes(meetingStart) + duration <= toMinutes(workEnd);

Object.assign(window, { isWithinLength, isPalindrome, extractDigits, isMeetingWithinWorkday });

export function normalizeUzPhone(input) {
  if (!input) return "";
  const digits = String(input).replace(/\D/g, "");
  if (digits.startsWith("998")) {
    return `+${digits.slice(0, 12)}`;
  }
  if (digits.length === 9) {
    return `+998${digits}`;
  }
  return digits ? `+998${digits.slice(0, 9)}` : "";
}

export function isValidUzPhone(input) {
  const norm = normalizeUzPhone(input);
  return /^\+998\d{9}$/.test(norm);
}

export function formatUzPhone(input) {
  const digits = String(input || "").replace(/\D/g, "");
  let body = digits;
  if (body.startsWith("998")) {
    body = body.slice(3);
  }
  body = body.slice(0, 9);

  if (body.length === 0) return "+998 ";
  if (body.length <= 2) return `+998 (${body}`;
  if (body.length <= 5) return `+998 (${body.slice(0, 2)}) ${body.slice(2)}`;
  if (body.length <= 7) {
    return `+998 (${body.slice(0, 2)}) ${body.slice(2, 5)}-${body.slice(5)}`;
  }
  return `+998 (${body.slice(0, 2)}) ${body.slice(2, 5)}-${body.slice(
    5,
    7
  )}-${body.slice(7, 9)}`;
}

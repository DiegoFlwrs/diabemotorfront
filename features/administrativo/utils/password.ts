export type PasswordRequirementId =
  | "minLength"
  | "uppercase"
  | "lowercase"
  | "number"
  | "special";

export type PasswordRequirement = {
  id: PasswordRequirementId;
  label: string;
  test: (password: string) => boolean;
};

export const PASSWORD_REQUIREMENTS: PasswordRequirement[] = [
  {
    id: "minLength",
    label: "Mínimo 8 caracteres",
    test: (password) => password.length >= 8,
  },
  {
    id: "uppercase",
    label: "Al menos una mayúscula",
    test: (password) => /[A-ZÁÉÍÓÚÑ]/.test(password),
  },
  {
    id: "lowercase",
    label: "Al menos una minúscula",
    test: (password) => /[a-záéíóúñ]/.test(password),
  },
  {
    id: "number",
    label: "Al menos un número",
    test: (password) => /\d/.test(password),
  },
  {
    id: "special",
    label: "Al menos un símbolo (!@#$%&*_+=?-)",
    test: (password) => /[!@#$%&*_+=?\-]/.test(password),
  },
];

export function getPasswordRequirementStatus(password: string) {
  return PASSWORD_REQUIREMENTS.map((requirement) => ({
    id: requirement.id,
    label: requirement.label,
    met: requirement.test(password),
  }));
}

export function isPasswordValid(password: string): boolean {
  return PASSWORD_REQUIREMENTS.every((requirement) =>
    requirement.test(password),
  );
}

export function getPasswordValidationMessage(password: string): string | null {
  if (!password) {
    return "Ingresa o genera una contraseña.";
  }

  const unmet = PASSWORD_REQUIREMENTS.find(
    (requirement) => !requirement.test(password),
  );

  return unmet ? `La contraseña no cumple: ${unmet.label.toLowerCase()}.` : null;
}

const UPPER = "ABCDEFGHJKLMNPQRSTUVWXYZ";
const LOWER = "abcdefghijkmnopqrstuvwxyz";
const NUMBERS = "23456789";
const SPECIAL = "!@#$%&*_+=?-";
const ALL = `${UPPER}${LOWER}${NUMBERS}${SPECIAL}`;

function randomChar(alphabet: string): string {
  const index = Math.floor(Math.random() * alphabet.length);
  return alphabet[index] ?? alphabet[0]!;
}

export function generateSecurePassword(length = 12): string {
  const safeLength = Math.max(length, 8);
  const chars = [
    randomChar(UPPER),
    randomChar(LOWER),
    randomChar(NUMBERS),
    randomChar(SPECIAL),
  ];

  for (let i = chars.length; i < safeLength; i += 1) {
    chars.push(randomChar(ALL));
  }

  for (let i = chars.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    const current = chars[i]!;
    chars[i] = chars[j]!;
    chars[j] = current;
  }

  return chars.join("");
}

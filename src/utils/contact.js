export const LIMITS = { name: 80, email: 254, whatsapp: 24, message: 2000 };
export const COOLDOWN_MS = 30000;

function isEmail(value) {
  const [local, domain, extra] = value.split("@");
  if (!local || !domain || extra !== undefined || local.length > 64)
    return false;
  if (
    !/^[a-z0-9.!#$%&'*+/=?^_\x60{|}~-]+$/i.test(local) ||
    local.startsWith(".") ||
    local.endsWith(".") ||
    local.includes("..")
  )
    return false;
  const parts = domain.split(".");
  return (
    parts.length > 1 &&
    /^[a-z]{2,63}$/i.test(parts.at(-1)) &&
    parts.every((part) => /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i.test(part))
  );
}

export function validateContact(mode, values) {
  const errors = {};
  const name = values.name.trim();
  const contact = values.contact.trim();
  const message = values.message.trim();

  if (
    !/\p{L}/u.test(name) ||
    name.length > LIMITS.name ||
    /[<>\r\n]/.test(name)
  ) {
    errors.name = "Enter your name using up to 80 characters.";
  }
  if (mode === "email") {
    if (contact.length > LIMITS.email || !isEmail(contact)) {
      errors.contact = "Enter a valid email address.";
    }
  } else if (
    contact.length > LIMITS.whatsapp ||
    !/^\+?[1-9]\d{7,14}$/.test(contact.replace(/[ ()-]/g, ""))
  ) {
    errors.contact = "Include your country code and 8 to 15 digits.";
  }
  if (message.length < 10 || message.length > LIMITS.message) {
    errors.message = "Enter a message between 10 and 2,000 characters.";
  }
  return errors;
}

export function whatsappUrl(number, values) {
  const url = new URL("https://wa.me/" + number);
  const text = [
    "Hi Ubaid,",
    "My name is " + values.name.trim() + ".",
    values.message.trim(),
    "My WhatsApp number is " + values.contact.trim(),
  ].join("\n\n");
  url.searchParams.set("text", text);
  return url.href;
}

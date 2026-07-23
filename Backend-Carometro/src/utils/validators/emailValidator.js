const validator = require("validator");

const allowedDomains = process.env.ALLOWED_EMAIL_DOMAINS.split(",");

// Evita problemas de sensitive cases para o email.
function normalizeEmail(email) {
  return email.trim().toLowerCase();
}

// Lib de validação do npm.
function isValidEmail(email) {
  if (process.env.SKIP_VALIDATORS === "true") return true;
  return validator.isEmail(email);
}

function hasAllowedDomain(email) {
  // Blindagem extra, evita erro bobo
  if (!isValidEmail(email)) {
    return false;
  }
  
  if (process.env.SKIP_VALIDATORS === "true") return true;

  const domain = email.split("@")[1];

  return allowedDomains.includes(domain);
}

module.exports = {
  normalizeEmail,
  isValidEmail,
  hasAllowedDomain,
};
export function validateEmail(email: string): boolean {
  const re = /^(([^<>()\[\]\\.,;:\s@\"]+(\.[^<>()\[\]\\.,;:\s@\"]+)*)|(\".+\"))@(([^<>()[\]\\.,;:\s@\"]+\.)+[^<>()[\]\\.,;:\s@\"]{2,})$/i;
  return re.test(email.toLowerCase());
}

export function validatePassword(password: string): boolean {
  return password.length >= 8;
}

// Add more form validation utilities as needed
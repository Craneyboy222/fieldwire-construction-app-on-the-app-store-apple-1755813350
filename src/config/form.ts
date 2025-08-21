/* Form configuration */

export const FORM_CONFIG = {
  validation: {
    emailPattern: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/, // Regex for email validation
    passwordMinLength: 8, // Minimum password length
  },
  autoSave: true, // Enable autosave for forms
  autoSaveInterval: 30000, // Autosave interval in ms
};
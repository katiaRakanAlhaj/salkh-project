// The dashboard may hold a placeholder such as "." when there is no phone,
// so a value only counts as a phone number if it contains a digit.
export const hasPhone = (phone) => /[0-9٠-٩]/.test(String(phone ?? ""));

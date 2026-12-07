export const enquiryTypes = ["Air cargo", "Freight forwarding", "Something else"];

// name: [max length, required]
export const fields = {
  name: [100, true], company: [100, false], email: [200, true], phone: [40, false],
  destination: [200, true], details: [2000, true],
};

export function validateQuote(body) {
  const data = {}, errors = {};
  data.type = typeof body?.type === "string" ? body.type : "";
  if (!enquiryTypes.includes(data.type)) errors.type = "Choose what you need help with.";
  for (const [key, [max, required]] of Object.entries(fields)) {
    const value = typeof body?.[key] === "string" ? body[key].trim() : "";
    if (required && !value) errors[key] = "This field is required.";
    else if (value.length > max) errors[key] = `Please use ${max} characters or fewer.`;
    data[key] = value;
  }
  if (data.email && !errors.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email))
    errors.email = "Enter an email address like name@example.com.";
  return { data, errors };
}

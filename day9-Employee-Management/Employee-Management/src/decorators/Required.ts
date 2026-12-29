// Property decorator: records properties that must have non-empty values.
const requiredProperties = new WeakMap<object, Set<string>>();

export function Required(target: object, propertyKey: string): void {
  let properties = requiredProperties.get(target);
  if (!properties) {
    properties = new Set<string>();
    requiredProperties.set(target, properties);
  }
  properties.add(propertyKey);
}

// Call this after an object is created or before saving it.
export function validateRequired(instance: object): string[] {
  const properties = requiredProperties.get(Object.getPrototypeOf(instance)) ??
    requiredProperties.get(instance) ??
    new Set<string>();

  const errors: string[] = [];
  for (const property of properties) {
    const value = (instance as Record<string, unknown>)[property];
    if (value === undefined || value === null ||
        (typeof value === "string" && value.trim() === "")) {
      errors.push(`${property} is required.`);
    }
  }
  return errors;
}
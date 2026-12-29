import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export const nameValidator: ValidatorFn = (control: AbstractControl): ValidationErrors | null =>
  !control.value || /^[A-Za-z]+(?:[ '\u2019-][A-Za-z]+)*$/.test(control.value.trim()) ? null : { name: true };

export const emailDomainValidator = (domains: string[]): ValidatorFn => (control) => {
  if (!control.value) return null;
  const domain = String(control.value).split('@')[1]?.toLowerCase();
  return domains.includes(domain) ? null : { emailDomain: true };
};

export const passwordStrengthValidator: ValidatorFn = (control) => {
  const value = String(control.value || '');
  if (!value) return null;
  const errors: Record<string, boolean> = {};
  if (value.length < 6) errors['minLength'] = true;
  if (!/[A-Z]/.test(value)) errors['uppercase'] = true;
  if (!/[a-z]/.test(value)) errors['lowercase'] = true;
  if (!/[0-9]/.test(value)) errors['number'] = true;
  if (!/[^A-Za-z0-9\s]/.test(value)) errors['special'] = true;
  if (/\s/.test(value)) errors['whitespace'] = true;
  return Object.keys(errors).length ? { passwordStrength: errors } : null;
};

export const passwordMatchValidator: ValidatorFn = (group) =>
  group.get('password')?.value === group.get('confirmPassword')?.value ? null : { passwordMismatch: true };

export const minimumAgeValidator = (minimumAge: number): ValidatorFn => (control) => {
  if (!control.value) return null;
  const birth = new Date(`${control.value}T00:00:00`);
  const today = new Date();
  let age = today.getFullYear() - birth.getFullYear();
  if (today.getMonth() < birth.getMonth() || (today.getMonth() === birth.getMonth() && today.getDate() < birth.getDate())) age--;
  return birth > today || age < minimumAge ? { minimumAge: true } : null;
};

export const usernameValidator: ValidatorFn = (control) =>
  !control.value || /^[A-Za-z][A-Za-z0-9_]*$/.test(control.value) ? null : { username: true };

export const uniqueSkillValidator: ValidatorFn = (control) => {
  const value = String(control.value || '').trim().toLowerCase();
  const skills = control.parent?.parent?.get('skills')?.value as Array<{ name: string }> | undefined;
  return !value || !skills || skills.filter(skill => skill.name.trim().toLowerCase() === value).length < 2 ? null : { duplicateSkill: true };
};

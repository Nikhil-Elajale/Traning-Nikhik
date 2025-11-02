import { AbstractControl, ValidationErrors } from '@angular/forms';

export function cityNameValidator(control: AbstractControl): ValidationErrors | null {
  const city = control.value;

  
  if (!city) return null;

  
  const isValid = /^[A-Z][a-zA-Z\s]*$/.test(city);

  return isValid ? null : { invalidCity: true };
}

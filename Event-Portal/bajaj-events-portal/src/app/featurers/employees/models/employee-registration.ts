import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { cityNameValidator } from "../../../shared/Validation/city-validation";

export class EmployeeRegistration {
  employeeForm: FormGroup;

  constructor(private fb: FormBuilder) {
    this.employeeForm = this.fb.group({
      employeeId: [0, [Validators.required]],
      employeeName: ['Name', [Validators.required, Validators.minLength(3)]],
      address: ['addrees', Validators.required],
      city: ['city', [Validators.required, cityNameValidator]],
      zipcode: [0, [Validators.required]],
      phone: ['phoneno', [Validators.required]],
      email: ['example@gmail.com', [Validators.required, Validators.email]],
      skillSets: ['skillSet', Validators.required],
      country: ['country', Validators.required],
      joiningDate: ['Date', Validators.required]
    });
  }

  // get f() {
  //   return this.employeeForm.controls;
  // }
}

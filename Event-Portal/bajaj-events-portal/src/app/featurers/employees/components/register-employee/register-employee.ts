import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { EmployeeRegistration } from '../../models/employee-registration';
import { Router } from '@angular/router';

import { Subscription } from 'rxjs';
import { EventsApi} from '../../services/events-api'; 

@Component({
  selector: 'app-register-employee',
  imports: [ReactiveFormsModule],
  templateUrl: './register-employee.html',
  styleUrl: './register-employee.css',
})
export class RegisterEmployee {
  private _employeesApi = inject(EventsApi);
  private _router = inject(Router);
  private _employeesApiSubscription!: Subscription;

  protected title: string = "Register New Employee";
  protected register: EmployeeRegistration = new EmployeeRegistration(inject(FormBuilder));

 protected onEmployeeSubmit(): void {
  
  if (this.register.employeeForm.invalid) {
    this.register.employeeForm.markAllAsTouched();
    return;
  }

  this._employeesApiSubscription = this._employeesApi
    .registerNewEmployee(this.register.employeeForm.value)
    .subscribe({
      next: (data) => {
        if (data.acknowledged === true || data.success === true) {
          this._router.navigate(['/employees']);
        }
      },
      error: (err) => console.error('Error registering employee:', err),
    });
}

hasNumber(value: string): boolean {
  return /\d/.test(value);
}



  ngOnDestroy(): void {
    if (this._employeesApiSubscription) {
      this._employeesApiSubscription.unsubscribe();
    }
  }
}

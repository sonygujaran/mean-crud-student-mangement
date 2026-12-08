import { Component } from '@angular/core';
import { Employee } from '../../shared/employee.model';
import { EmployeeService } from '../../shared/employee.service';

@Component({
  selector: 'app-employee-form',
  templateUrl: './employee-form.component.html',
  styles: [
  ]
})
export class EmployeeFormComponent {
  submitted: boolean = false;

  constructor(public service: EmployeeService) { }


  onSubmit(): void {
    this.submitted = true;
    const form = this.service.employeeForm;
    if (form.invalid) {
      form.markAllAsTouched();
      return;
    }

    const isUpdate = form.get('_id')?.value !== '';
    const request = isUpdate ? this.service.putEmployee() : this.service.postEmployee();
    request.subscribe({
      next: () => {
        this.service.fetchEmployeeList();
        alert(`Employee details ${isUpdate ? 'updated' : 'created'} successfully.`);
        this.resetForm();
      },
      error: (error: Error) => {
        console.error('Unable to save employee:', error);
        alert('Unable to save employee. Check that the server is running and try again.');
      }
    });
  }

  resetForm() {
    this.service.employeeForm.reset(new Employee());
    this.submitted = false;
  }
}

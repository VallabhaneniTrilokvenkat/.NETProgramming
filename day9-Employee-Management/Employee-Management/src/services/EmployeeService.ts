import Employee from "../models/Employee";
import { Department } from "../models/Department";
import { LogMethod } from "../decorators/LogMethod";
import { validateRequired } from "../decorators/Required";

export type EmployeeSearch = number | string; // Union type

export class EmployeeService {
  private employees: Employee[] = [];
  private departments: Department[] = [];

  @LogMethod
  public addEmployee(employee: Employee): boolean {
    const errors = validateRequired(employee);
    if (errors.length > 0) {
      console.log("Employee validation failed:", errors.join(" "));
      return false;
    }
    if (this.employees.some((item) => item.id === employee.id)) {
      console.log(`Employee ID ${employee.id} already exists.`);
      return false;
    }
    this.employees.push(employee);
    console.log(`Employee added: ${employee.name}`);
    return true;
  }

  @LogMethod
  public updateSalary(employeeId: number, newSalary: number): boolean {
    const employee = this.employees.find((item) => item.id === employeeId);
    if (!employee) {
      console.log(`Employee ${employeeId} not found.`);
      return false;
    }
    if (newSalary <= 0) {
      console.log("Salary must be greater than zero.");
      return false;
    }
    employee.salary = newSalary;
    console.log(`Salary updated for ${employee.name}: ₹${newSalary}`);
    return true;
  }

  @LogMethod
  public addDepartment(department: Department): void {
    this.departments.push(department);
    console.log(`Department added: ${department.name}`);
  }

  public findEmployee(search: EmployeeSearch): Employee | undefined {
    return this.employees.find((employee) =>
      typeof search === "number"
        ? employee.id === search
        : employee.name.toLowerCase() === search.toLowerCase()
    );
  }

  public listEmployees(): void {
    console.log("\n--- Employee List ---");
    if (this.employees.length === 0) {
      console.log("No employees found.");
      return;
    }
    for (const employee of this.employees) {
      console.log(
        `${employee.id} | ${employee.name} | ${employee.department} | ` +
        `₹${employee.salary}/month | ${employee.status}`
      );
    }
  }

  public listDepartments(): void {
    console.log("\n--- Departments ---");
    for (const department of this.departments) {
      console.log(department.getDetails());
    }
  }
}

export default EmployeeService;
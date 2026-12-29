import { LogClass } from "../decorators/LogClass";
import { Required } from "../decorators/Required";

export type EmployeeStatus = "Active" | "On Leave" | "Resigned";

export interface EmployeeInfo {
  id: number;
  name: string;
  email: string;
  department: string;
  status?: EmployeeStatus; // Optional property
}

@LogClass
export class Employee implements EmployeeInfo {
  @Required
  public id: number;

  @Required
  public name: string;

  @Required
  public email: string;

  public department: string;
  public status: EmployeeStatus;
  public skills: string[];
  public salary: number;
  public isFullTime: boolean;

  constructor(
    id: number,
    name: string,
    email: string,
    department: string,
    salary: number,
    skills: string[] = [],
    status: EmployeeStatus = "Active",
    isFullTime: boolean = true
  ) {
    this.id = id;
    this.name = name;
    this.email = email;
    this.department = department;
    this.salary = salary;
    this.skills = skills;
    this.status = status;
    this.isFullTime = isFullTime;
  }

  // Function parameter and return types
  public getAnnualSalary(): number {
    return this.salary * 12;
  }

  public getSummary(): string {
    return `${this.name} (${this.email}) - ${this.department}`;
  }
}

export default Employee;
import Employee from "./Employee";

export class Manager extends Employee {
  constructor(
    id: number,
    name: string,
    email: string,
    department: string,
    salary: number,
    public teamSize: number
  ) {
    super(id, name, email, department, salary, ["Leadership", "Planning"]);
  }

  public conductMeeting(): string {
    return `${this.name} is conducting a team meeting for ${this.teamSize} employees.`;
  }
}

export default Manager;
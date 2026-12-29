export interface DepartmentInfo {
  id: number;
  name: string;
  location?: string;
}

export class Department implements DepartmentInfo {
  constructor(
    public id: number,
    public name: string,
    public location?: string
  ) {}

  public getDetails(): string {
    return `${this.name} Department${this.location ? ` - ${this.location}` : ""}`;
  }
}

export default Department;
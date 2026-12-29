import Employee, { EmployeeInfo } from "./models/Employee"; // default + named import
import Department from "./models/Department"; // default import
import { Manager } from "./models/Manager"; // named import
import EmployeeService from "./services/EmployeeService";

// Primitive types, object type, array type and type alias demonstration.
const companyName: string = "BrightTech Solutions";
const establishedYear: number = 2018;
const isHiring: boolean = true;
const officeLocations: string[] = ["Vijayawada", "Hyderabad"];
type Contact = { phone: string; email: string };
const hrContact: Contact = {
  phone: "+91-90000-12345",
  email: "hr@brighttech.example"
};

console.log(`\nWelcome to ${companyName}`);
console.log(`Established: ${establishedYear}; Hiring: ${isHiring}`);
console.log(`Offices: ${officeLocations.join(", ")}`);
console.log(`HR Contact: ${hrContact.phone} | ${hrContact.email}`);

const service = new EmployeeService();

const engineering = new Department(1, "Engineering", "Hyderabad");
const humanResources = new Department(2, "Human Resources", "Vijayawada");
service.addDepartment(engineering);
service.addDepartment(humanResources);

const employee1 = new Employee(
  101,
  "Ananya Rao",
  "ananya@brighttech.example",
  "Engineering",
  55000,
  ["TypeScript", "Node.js"]
);

const employee2 = new Employee(
  102,
  "Rahul Kumar",
  "rahul@brighttech.example",
  "Human Resources",
  42000,
  ["Recruitment", "Communication"],
  "On Leave"
);

const manager = new Manager(
  201,
  "Priya Sharma",
  "priya@brighttech.example",
  "Engineering",
  85000,
  6
);

service.addEmployee(employee1);
service.addEmployee(employee2);
service.addEmployee(manager);

service.updateSalary(101, 60000);
service.listEmployees();
service.listDepartments();

console.log("\n--- Search Employee ---");
const found = service.findEmployee("Ananya Rao");
console.log(found ? found.getSummary() : "Employee not found.");

console.log("\n--- Manager Activity ---");
console.log(manager.conductMeeting());

console.log(`\nAnnual salary of ${employee1.name}: ₹${employee1.getAnnualSalary()}`);

// Interface example with an optional property.
const employeeRecord: EmployeeInfo = {
  id: 103,
  name: "Kiran Das",
  email: "kiran@brighttech.example",
  department: "Engineering"
};
console.log("\nInterface example:", employeeRecord);

// Property decorator validation example: deliberately create an invalid employee.
console.log("\n--- Required Property Validation Demo ---");
const invalidEmployee = new Employee(104, "   ", "", "Engineering", 30000);
service.addEmployee(invalidEmployee);
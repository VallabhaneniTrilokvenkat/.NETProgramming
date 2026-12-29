export interface Skill { name: string; level: string; }
export interface Project { title: string; technologies: string; description: string; url: string; }
export interface JobApplication {
  id: string;
  personalInformation: { fullName: string; email: string; phone: string; dob: string; gender: string; address: string; city: string; pin: string; };
  educationalInformation: { qualification: string; specialization: string; college: string; graduationYear: number; percentage: number; };
  professionalInformation: { jobRole: string; experienceType: string; yearsExperience: number | null; previousCompany: string; salary: number; location: string; noticePeriod: string; };
  skills: Skill[];
  projects: Project[];
}

export abstract class User {
  // public: accessible from anywhere
  public userId: number;
  public name: string;
  public email: string;

  // protected: accessible in this class and its child classes
  protected accountStatus: "active" | "blocked" = "active";

  // private: accessible only inside User
  private password: string;

  constructor(userId: number, name: string, email: string, password: string) {
    this.userId = userId;
    this.name = name;
    this.email = email;
    this.password = password;
  }

  public login(password: string): boolean {
    const success = this.password === password && this.accountStatus === "active";
    console.log(success ? `${this.name} logged in successfully.` : "Login failed.");
    return success;
  }

  public abstract displayRole(): void;
}
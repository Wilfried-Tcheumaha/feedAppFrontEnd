import { validCredentials, invalidCredentials } from "../fixtures/login.json";

// valid login from the front end
describe("Valid Login Test", () => {
    it("should allow a user to log in with valid credentials", () => {
      cy.login(validCredentials);
      cy.location("pathname").should("include", "/app/dashboard");
    });
  });
// valid login from the backend
  describe("Valid Login Server Response Test", () => {
    it("should be able to get a valid response from server", () => {
      cy.loginServerResponseCheck(validCredentials);
    });
  });
// invalid login from the front end
  describe("Invalid Login Test", () => {
    it("should not allow a user to log in with invalid credentials", () => {
      cy.login(invalidCredentials);
      cy.get("#messageBadge").should(
        "contain",
        "Username or Password is Incorrect. Please try again"
      );
    });
  });
// invalid login from the backend
  describe("InValid Login Server Response Test", () => {
    it("should be able to get a invalid response from server", () => {
      cy.invalidloginServerResponseCheck(invalidCredentials);
    });
  });
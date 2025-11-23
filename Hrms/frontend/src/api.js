import axios from "axios";

const API = axios.create({
  baseURL: process.env.REACT_APP_API_URL,
});

// signup organisation
export const signupOrganisation = (data) =>
  API.post("/auth/register-organisation", data);

// login
export const loginUser = (data) =>
  API.post("/auth/login", data);

// get employees
export const getEmployees = () =>
  API.get("/employees");

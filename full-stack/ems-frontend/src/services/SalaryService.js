import axios from "axios";

const SALARY_API_BASE_URL = 'http://localhost:8080/api/salaries';

export const listSalaries = () =>
    axios.get(SALARY_API_BASE_URL);

export const createSalary = (salary) =>
    axios.post(SALARY_API_BASE_URL, salary);

export const getSalary = (salaryId) =>
    axios.get(`${SALARY_API_BASE_URL}/${salaryId}`);

export const updateSalary = (id, salary) => axios.put(`${API}/${id}`, salary);


export const deleteSalary = (salaryId) =>
    axios.delete(`${SALARY_API_BASE_URL}/${salaryId}`);
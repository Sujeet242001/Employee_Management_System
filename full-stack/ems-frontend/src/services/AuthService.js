import axios from "axios";

const AUTH_URL = "http://localhost:8080/api";

export const login = async (user) => {
  try {
    const response = await axios.post(`${AUTH_URL}/login`, user);
    // Optional: if backend returns token, you can save it in localStorage
    // localStorage.setItem("token", response.data.token);
    return response;
  } catch (error) {
    throw error;
  }
};



// import axios from "axios";

// const AUTH_URL = "http://localhost:8080/api";

// export const login = (user) => {
//     return axios.post(`${AUTH_URL}/login`, user);
// };
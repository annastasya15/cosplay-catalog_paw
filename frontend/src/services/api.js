import axios from "axios";

const API_URL = "http://localhost:5000/api/costumes";


const API = axios.create({
  baseURL: "http://localhost:5000/api",
});

export const createCostume = (formData) => {
  return axios.post(API_URL, formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
};

// GET (Fungsi Cari)
export const getCostumes = (filters = {}) =>
  axios.get(API_URL, { params: filters });

export const updateCostume = (id, data) => axios.put(`${API_URL}/${id}`, data);
export const deleteCostume = (id) => axios.delete(`${API_URL}/${id}`);

//api login
export const loginUser = (data) =>
  axios.post("http://localhost:5000/api/users/login", data);

//register
export const registerUser = (data) =>
  axios.post("http://localhost:5000/api/users/register", data);

export const toggleWishlist = (costumeId, userId) =>
  axios.post(`http://localhost:5000/api/wishlist/${costumeId}`, {
    userId,
  });


export const getWishlist = (userId) =>
  axios.get(`http://localhost:5000/api/wishlist/${userId}`);


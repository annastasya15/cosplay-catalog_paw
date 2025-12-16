import axios from "axios";

const API_URL = "http://localhost:5000/api/costumes";

// CREATE dengan upload foto
export const createCostume = (data) => {
  const formData = new FormData();
  formData.append("namaKarakter", data.namaKarakter);
  formData.append("event", data.event);
  formData.append("bahan", data.bahan);
  formData.append("deskripsi", data.deskripsi);
  formData.append("kontakSeller", data.kontakSeller);
  formData.append("foto", data.foto);

  return axios.post(API_URL, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
};

export const getCostumes = (filters = {}) =>
  axios.get(API_URL, { params: filters });

export const updateCostume = (id, data) => axios.put(`${API_URL}/${id}`, data);
export const deleteCostume = (id) => axios.delete(`${API_URL}/${id}`);
export const toggleWishlist = (id) => axios.patch(`${API_URL}/${id}/wishlist`);

import axios from "axios";

const api = axios.create({
  baseURL: "/api",
  headers: { "Content-Type": "application/json" },
});

export const getDoctors = (specialty) =>
  api.get("/doctors", { params: specialty ? { specialty } : {} }).then((r) => r.data);

export const getDoctor = (id) => api.get(`/doctors/${id}`).then((r) => r.data);

export const bookAppointment = (payload) =>
  api.post("/appointments", payload).then((r) => r.data);

export const sendContactMessage = (payload) =>
  api.post("/contact", payload).then((r) => r.data);

export default api;

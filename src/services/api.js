// src/services/api.js

const API_URL = "http://localhost:3000";
// nanti ganti ke backend asli

export async function getBuses() {
  // simulasi data dari backend
  return [
    {
      id: 1,
      name: "PO Sumber Jaya",
      time: "08:00 - 14:00",
      price: "Rp 150.000",
    },
    {
      id: 2,
      name: "PO Agung Sejahtera",
      time: "09:00 - 15:00",
      price: "Rp 175.000",
    },
  ];
}

export async function getBusDetail(id) {
  return {
    id,
    name: "PO Sumber Jaya",
    route: "Jakarta → Bandung",
    time: "08:00 - 14:00",
    price: "Rp 150.000",
  };
}

import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Button from "../components/Button";

export default function PassengerForm() {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/payment");
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <form
        onSubmit={handleSubmit}
        className="p-4 bg-white m-4 rounded-xl shadow"
      >
        <h2 className="font-semibold mb-4">Data Penumpang</h2>

        <input
          type="text"
          placeholder="Nama Lengkap"
          className="w-full border p-2 rounded mb-3"
          required
        />

        <input
          type="text"
          placeholder="Nomor HP"
          className="w-full border p-2 rounded mb-3"
          required
        />

        <input
          type="email"
          placeholder="Email"
          className="w-full border p-2 rounded mb-4"
          required
        />

        <Button type="submit" full>
          Lanjut Pembayaran
        </Button>
      </form>
    </div>
  );
}

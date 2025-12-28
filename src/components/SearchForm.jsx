import { useNavigate } from "react-router-dom";
import Button from "./Button";

export default function SearchForm() {
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    // nanti data asal, tujuan, tanggal bisa dikirim
    navigate("/bus-list");
  };

  return (
    <form onSubmit={handleSearch} className="bg-white p-4 rounded-xl shadow">
      <div className="mb-3">
        <label className="text-sm text-gray-600">Kota Asal</label>
        <input
          type="text"
          placeholder="Contoh: Jakarta"
          className="w-full border p-2 rounded mt-1"
          required
        />
      </div>

      <div className="mb-3">
        <label className="text-sm text-gray-600">Kota Tujuan</label>
        <input
          type="text"
          placeholder="Contoh: Bandung"
          className="w-full border p-2 rounded mt-1"
          required
        />
      </div>

      <div className="mb-4">
        <label className="text-sm text-gray-600">Tanggal Berangkat</label>
        <input
          type="date"
          className="w-full border p-2 rounded mt-1"
          required
        />
      </div>

      <Button type="submit" full>
        Cari Bus
      </Button>
    </form>
  );
}

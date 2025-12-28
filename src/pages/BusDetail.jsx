import { useNavigate, useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import Button from "../components/Button";

export default function BusDetail() {
  const navigate = useNavigate();
  const { id } = useParams(); // id bus dari URL

  const handleChooseSeat = () => {
    navigate("/seat");
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="p-4 bg-white m-4 rounded-xl shadow">
        <h2 className="text-xl font-bold mb-2">PO Sumber Jaya</h2>

        <p className="text-gray-600 mb-1">Jakarta → Bandung</p>

        <p className="text-gray-600 mb-1">Jam: 08:00 - 14:00</p>

        <p className="font-bold text-blue-600 mb-4">Rp 150.000</p>

        <Button full onClick={handleChooseSeat}>
          Pilih Kursi
        </Button>
      </div>
    </div>
  );
}

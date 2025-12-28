import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Button from "../components/Button";

export default function Payment() {
  const navigate = useNavigate();

  const handlePay = () => {
    navigate("/success");
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="p-4 bg-white m-4 rounded-xl shadow">
        <h2 className="font-semibold mb-3">Pembayaran</h2>

        <p className="mb-2">Metode Pembayaran:</p>

        <select className="w-full border p-2 rounded mb-4">
          <option>Transfer Bank</option>
          <option>QRIS</option>
          <option>E-Wallet</option>
        </select>

        <p className="mb-4 font-bold text-blue-600">Total: Rp 150.000</p>

        <Button full onClick={handlePay}>
          Bayar Sekarang
        </Button>
      </div>
    </div>
  );
}

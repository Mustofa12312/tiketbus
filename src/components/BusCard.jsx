import { useNavigate } from "react-router-dom";
import Button from "./Button";

export default function BusCard({
  id = 1,
  name = "PO Sumber Jaya",
  time = "08:00 - 14:00",
  price = "Rp 150.000",
}) {
  const navigate = useNavigate();

  const handleSelect = () => {
    navigate(`/bus/${id}`);
  };

  return (
    <div className="bg-white p-4 rounded-xl shadow mb-4">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="font-semibold text-gray-800">{name}</h2>
          <p className="text-sm text-gray-500">{time}</p>
        </div>

        <div className="text-right">
          <p className="font-bold text-blue-600">{price}</p>
          <div className="mt-2">
            <Button onClick={handleSelect}>Pilih</Button>
          </div>
        </div>
      </div>
    </div>
  );
}

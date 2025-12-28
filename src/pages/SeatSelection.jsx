import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Seat from "../components/Seat";
import Button from "../components/Button";

export default function SeatSelection() {
  const navigate = useNavigate();
  const [selectedSeat, setSelectedSeat] = useState(null);

  const handleSelectSeat = (seatNumber) => {
    setSelectedSeat(seatNumber);
  };

  const handleNext = () => {
    if (!selectedSeat) {
      alert("Silakan pilih kursi terlebih dahulu");
      return;
    }
    navigate("/passenger");
  };

  const seats = ["1A", "1B", "2A", "2B", "3A", "3B", "4A", "4B"];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="p-4">
        <h2 className="font-semibold mb-3">Pilih Kursi</h2>

        <div className="grid grid-cols-4 gap-3 mb-6">
          {seats.map((seat) => (
            <Seat
              key={seat}
              number={seat}
              selected={selectedSeat === seat}
              onClick={() => handleSelectSeat(seat)}
            />
          ))}
        </div>

        <Button full onClick={handleNext}>
          Lanjut Isi Data
        </Button>
      </div>
    </div>
  );
}

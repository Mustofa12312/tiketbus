import Navbar from "../components/Navbar";
import BusCard from "../components/BusCard";

export default function BusList() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="p-4">
        <BusCard
          id={1}
          name="PO Sumber Jaya"
          time="08:00 - 14:00"
          price="Rp 150.000"
        />
        <BusCard
          id={2}
          name="PO Agung Sejahtera"
          time="09:00 - 15:00"
          price="Rp 175.000"
        />
      </div>
    </div>
  );
}

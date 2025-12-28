import Navbar from "../components/Navbar";

export default function Ticket() {
  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <Navbar />
      <h2 className="font-bold text-lg mb-2">Tiket Saya</h2>
      <p className="text-gray-600">
        Tiket yang sudah dibeli akan muncul di sini
      </p>
    </div>
  );
}

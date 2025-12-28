import Navbar from "../components/Navbar";
import Button from "../components/Button";

export default function Profile() {
  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <Navbar />
      <h2 className="font-bold text-lg mb-4">Profil</h2>

      <div className="bg-white p-4 rounded shadow">
        <p className="mb-2">
          <strong>Nama:</strong> Mustofa
        </p>
        <p className="mb-4">
          <strong>Email:</strong> mustofa@email.com
        </p>

        <Button full>Logout</Button>
      </div>
    </div>
  );
}

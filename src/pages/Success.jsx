import Navbar from "../components/Navbar";
import Button from "../components/Button";
import { QRCodeCanvas } from "qrcode.react";

export default function Success() {
  const bookingCode = "BUS-98231";

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="p-4">
        <div className="bg-white rounded-xl shadow p-4 mb-4 text-center">
          <h2 className="text-green-600 font-bold text-lg mb-2">
            ✅ Pemesanan Berhasil
          </h2>

          <p className="text-sm text-gray-600 mb-4">
            Tunjukkan QR Code ini saat naik bus
          </p>

          {/* QR CODE */}
          <div className="flex justify-center mb-4">
            <QRCodeCanvas
              value={bookingCode}
              size={180}
              bgColor="#ffffff"
              fgColor="#000000"
              level="H"
            />
          </div>

          <p className="font-bold text-blue-600 mb-4">{bookingCode}</p>

          <div className="border-t pt-3 space-y-2 text-sm text-left">
            <div className="flex justify-between">
              <span>Nama</span>
              <span className="font-semibold">Mustofa</span>
            </div>

            <div className="flex justify-between">
              <span>Rute</span>
              <span className="font-semibold">Jakarta → Bandung</span>
            </div>

            <div className="flex justify-between">
              <span>Jam</span>
              <span className="font-semibold">08:00 - 14:00</span>
            </div>

            <div className="flex justify-between">
              <span>Kursi</span>
              <span className="font-semibold">2A</span>
            </div>
          </div>
        </div>

        <Button full onClick={() => (window.location.href = "/")}>
          Kembali ke Beranda
        </Button>
      </div>
    </div>
  );
}

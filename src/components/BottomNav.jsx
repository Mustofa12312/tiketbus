import { useNavigate, useLocation } from "react-router-dom";

export default function BottomNav() {
  const navigate = useNavigate();
  const location = useLocation();

  const menu = [
    { label: "Home", path: "/" },
    { label: "Tiket", path: "/ticket" },
    { label: "Profil", path: "/profile" },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t flex justify-around py-2">
      {menu.map((item) => (
        <button
          key={item.path}
          onClick={() => navigate(item.path)}
          className={`text-sm font-medium ${
            location.pathname === item.path ? "text-blue-600" : "text-gray-500"
          }`}
        >
          {item.label}
        </button>
      ))}
    </div>
  );
}

export default function Seat({ number, selected, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`p-3 rounded-lg text-sm font-medium
        ${
          selected
            ? "bg-blue-600 text-white"
            : "bg-gray-200 text-gray-700 hover:bg-gray-300"
        }
      `}
    >
      {number}
    </button>
  );
}

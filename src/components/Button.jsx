export default function Button({
  children,
  onClick,
  type = "button",
  full = false,
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`${
        full ? "w-full" : ""
      } bg-blue-600 text-white py-2 px-4 rounded-lg font-medium hover:bg-blue-700 transition`}
    >
      {children}
    </button>
  );
}

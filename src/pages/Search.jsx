import Navbar from "../components/Navbar";
import SearchForm from "../components/SearchForm";

export default function Search() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="p-4">
        <SearchForm />
      </div>
    </div>
  );
}

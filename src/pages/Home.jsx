import Navbar from "../components/Navbar";
import BottomNav from "../components/BottomNav";
import SearchForm from "../components/SearchForm";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50 pb-16">
      <Navbar />

      <div className="p-4">
        <SearchForm />
      </div>

      <BottomNav />
    </div>
  );
}

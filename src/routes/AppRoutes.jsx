// src/routes/AppRoutes.jsx

import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "../pages/Home";
import Search from "../pages/Search";
import BusList from "../pages/BusList";
import BusDetail from "../pages/BusDetail";
import SeatSelection from "../pages/SeatSelection";
import PassengerForm from "../pages/PassengerForm";
import Payment from "../pages/Payment";
import Success from "../pages/Success";
import Ticket from "../pages/Ticket";
import Profile from "../pages/Profile";

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/search" element={<Search />} />
        <Route path="/bus-list" element={<BusList />} />
        <Route path="/bus/:id" element={<BusDetail />} />
        <Route path="/seat" element={<SeatSelection />} />
        <Route path="/passenger" element={<PassengerForm />} />
        <Route path="/payment" element={<Payment />} />
        <Route path="/success" element={<Success />} />
        <Route path="/ticket" element={<Ticket />} />
        <Route path="/profile" element={<Profile />} />
      </Routes>
    </BrowserRouter>
  );
}

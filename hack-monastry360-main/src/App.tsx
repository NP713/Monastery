import TripDetailPage from "./pages/TripDetailPage";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import MapPage from "./pages/MapPage";
import DetailPage from "./pages/DetailPage";
import TourPage from "./pages/TourPage";
import CalendarPage from "./pages/CalendarPage";
import ArchivePage from "./pages/ArchivePage";
import AboutPage from "./pages/AboutPage";
import NotFound from "./pages/NotFound";
import Chatbot from "./components/Chatbot";
import TripsPage from "./pages/TripsPage";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/trips" element={<TripsPage />} />
          <Route path="/trips/:id" element={<TripDetailPage />} />
          <Route path="/map" element={<MapPage />} />
          <Route path="/detail/:id" element={<DetailPage />} />
          <Route path="/tour" element={<TourPage />} />
          <Route path="/calendar" element={<CalendarPage />} />
          <Route path="/archive" element={<ArchivePage />} />
          <Route path="/about" element={<AboutPage />} />
          {/* NotFound route */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
      {/* Global Chatbot floating button */}
      <Chatbot />
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
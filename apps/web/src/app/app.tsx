import { BrowserRouter, Route, Routes } from "react-router-dom";
import { BrandProvider } from "../entities/brand/index.js";
import { TopBar } from "../widgets/top-bar/index.js";
import { Footer } from "../widgets/footer/index.js";
import { HomePage } from "../pages/home/index.js";
import { CarDetailPage } from "../pages/car-detail/index.js";
import { AdminPage } from "../pages/admin/index.js";

export function App() {
  return (
    <BrandProvider>
      <BrowserRouter>
        <div className="shell">
          <TopBar />
          <main className="shell__main">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/car/:id" element={<CarDetailPage />} />
              <Route path="/admin" element={<AdminPage />} />
              <Route path="*" element={<HomePage />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </BrandProvider>
  );
}

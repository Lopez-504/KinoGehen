
import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

import Navbar from "./components/Navbar";
import ScrollToTop from "./components/ScrollToTop";

import LandingPage from "./pages/LandingPage";
import MoviesCatalogue from "./pages/MoviesCatalogue";
//import DetailPage from "./pages/DetailPage";
//import QuotesPage from "./pages/QuotesPage";

function App() {
  return (
    <BrowserRouter>

      <ScrollToTop />

      <Navbar />

      <Routes>

        <Route
          path="/KinoGehen"
          element={<LandingPage />}
        />

        {/* CATALOGUES */}

        <Route
          path="/movies"
          element={<MoviesCatalogue type="movie" />}
        />

        <Route
          path="/directors"
          element={<MoviesCatalogue type="director" />}
        />

        <Route
          path="/actors"
          element={<MoviesCatalogue type="actor" />}
        />

        {/* INDIVIDUAL PAGES */}
        {/* 
        <Route
          path="/movies/:movieId"
          element={<DetailPage type="movie" />}
        />

        <Route
          path="/directors/:directorId"
          element={<DetailPage type="director" />}
        />

        <Route
          path="/actors/:actorId"
          element={<DetailPage type="actor" />}
        />

        <Route
          path="/quotes"
          element={<QuotesPage />}
        />
        */}

      </Routes>

    </BrowserRouter>
  );
}

export default App;
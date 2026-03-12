import {
  BrowserRouter as Router,
  Route,
  Routes,
  Navigate,
} from "react-router-dom";
import { MainLayout } from "./layouts/MainLayout";
import { SimpleLayout } from "./layouts/SimpleLayout";
import Register from "./pages/Register";
import SignIn from "./pages/SignIn";
import AddHotel from "./pages/AddHotel";
import { useAppContext } from "./contexts/AppContext";
import MyHotels from "./pages/MyHotels";
import EditHotel from "./pages/EditHotel";
import Search from "./pages/Search";
import Detail from "./pages/Detail";
import Booking from "./pages/Booking";
import MyBookings from "./pages/MyBookings";
import Home from "./pages/Home";

const App = () => {
  const { isLoggedIn } = useAppContext();
  return (
    <Router>
      <Routes>
        <Route
          path="/"
          element={
            <MainLayout>
              <Home />
            </MainLayout>
          }
        />
        <Route
          path="/search"
          element={
            <MainLayout>
              <Search />
            </MainLayout>
          }
        />
        <Route
          path="/detail/:hotelId"
          element={
            <MainLayout>
              <Detail />
            </MainLayout>
          }
        />
        <Route
          path="/register"
          element={
            <SimpleLayout>
              <Register />
            </SimpleLayout>
          }
        />
        <Route
          path="/sign-in"
          element={
            <SimpleLayout>
              <SignIn />
            </SimpleLayout>
          }
        />

        {isLoggedIn && (
          <>
            <Route
              path="/hotel/:hotelId/booking"
              element={
                <SimpleLayout>
                  <Booking />
                </SimpleLayout>
              }
            />

            <Route
              path="/add-hotel"
              element={
                <SimpleLayout>
                  <AddHotel />
                </SimpleLayout>
              }
            />
            <Route
              path="/edit-hotel/:hotelId"
              element={
                <SimpleLayout>
                  <EditHotel />
                </SimpleLayout>
              }
            />
            <Route
              path="/my-hotels"
              element={
                <SimpleLayout>
                  <MyHotels />
                </SimpleLayout>
              }
            />
            <Route
              path="/my-bookings"
              element={
                <SimpleLayout>
                  <MyBookings />
                </SimpleLayout>
              }
            />
          </>
        )}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
};

export default App;

import { Link } from "react-router-dom";
import { useAppContext } from "../contexts/AppContext";
import SignOutButton from "./SignOutButton";

const Header = () => {
  const { isLoggedIn } = useAppContext();

  return (
    <header className="fixed w-full top-0 z-50 bg-blue-900/95 backdrop-blur-md border-b border-blue-800/50 shadow-sm transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
        <span className="text-2xl md:text-3xl text-white font-extrabold tracking-tight drop-shadow-sm">
          <Link to="/">VisionInn</Link>
        </span>
        <nav className="flex items-center space-x-1 md:space-x-4">
          {isLoggedIn ? (
            <>
              <Link
                className="text-blue-100 px-3 py-2 rounded-lg font-medium hover:text-white hover:bg-blue-800 transition-all duration-200"
                to="/my-bookings"
              >
                My Bookings
              </Link>
              <Link
                className="text-blue-100 px-3 py-2 rounded-lg font-medium hover:text-white hover:bg-blue-800 transition-all duration-200"
                to="/my-hotels"
              >
                My Hotels
              </Link>
              <SignOutButton />
            </>
          ) : (
            <Link
              to="/sign-in"
              className="bg-white text-blue-600 px-5 py-2.5 rounded-xl font-bold hover:bg-blue-50 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 active:scale-95"
            >
              Sign In
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Header;

import Footer from "../components/Footer";
import Header from "../components/Header";
import Hero from "../components/Hero";
import SearchBar from "../components/SearchBar";

interface Props {
  children: React.ReactNode;
}

export const MainLayout = ({ children }: Props) => {
  return (
    <div className="flex flex-col min-h-screen bg-slate-50">
      <Header />

      <div className="pt-20">
        <Hero />
        <SearchBar />
      </div>

      <div className="max-w-7xl mx-auto px-4 pt-10 pb-4 sm:px-6 lg:px-8 flex-1 w-full">
        {children}
      </div>

      <Footer />
    </div>
  );
};
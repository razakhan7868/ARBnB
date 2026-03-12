import Footer from "../components/Footer";
import Header from "../components/Header";

interface Props {
  children: React.ReactNode;
}

export const SimpleLayout = ({ children }: Props) => {
  return (
    <div className="flex flex-col min-h-screen bg-slate-50">
      <Header />

      <div className="pt-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 pb-10 flex-1 w-full">
        {children}
      </div>

      <Footer />
    </div>
  );
};
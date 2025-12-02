import { Outlet } from "react-router-dom";
import Footer from "@/components/public/navigation/footer/Footer";
import Header from "@/components/public/navigation/header/Header";

const PublicLayout = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default PublicLayout;

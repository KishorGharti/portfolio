import Navbar from '../components/navbar/Navbar';
import Footer from '../components/ui/Footer';
import CustomCursor from '../components/cursor/CustomCursor';
import ScrollProgress from '../components/ui/ScrollProgress';

const MainLayout = ({ children }) => {
  return (
    <>
      <CustomCursor />
      <ScrollProgress />
      <div className="noise-overlay" />
      <Navbar />
      <main>{children}</main>
      <Footer />
    </>
  );
};

export default MainLayout;

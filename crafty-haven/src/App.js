import './App.css';
import { useLocation } from 'react-router-dom';
import AllRoutes from './components/AllRoutes/AllRoutes';
import Footer from './components/Footer';
import Navbar from './components/Navbar';


function App() {
  const { pathname } = useLocation();
  const isAdmin = pathname.startsWith("/admin");

  return (
    <div className="App">
      {!isAdmin && <Navbar />}
      <AllRoutes />
      {!isAdmin && <Footer />}
    </div>
  );
}

export default App;

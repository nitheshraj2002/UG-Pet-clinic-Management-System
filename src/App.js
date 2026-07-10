import Footer from "./components/Footer";
import Header from "./components/Header";
import About from "./pages/AboutPages";
import BlogDeatil from "./pages/BlogDeatilPage";
import BlogPages from "./pages/BlogPages";
import Booking from "./pages/BookingPages";
import Contact from "./pages/ContactPages";

import Home from "./pages/HomePages";
import Price from "./pages/PricePages";
import Services from "./pages/ServicesPages";
import { BrowserRouter as Router, Routes , Route } from 'react-router-dom';
import Appointment from "./pages/Appointment";
import ReadMore from "./pages/ReadMore";
import LearnMore from "./pages/LearnMore";






function App() {
  return (
    <>
      <Router >
      <Header />
        <Routes >
          <Route exact path='/' element={<Home/>} />
          <Route path='/contact' element={<Contact/>} />
          <Route path='/about' element={<About/>} />
          <Route path='/blogdeatil' element={<BlogDeatil/>} />
          <Route path='/blogpages' element={<BlogPages/>} />
          <Route path='/booking' element={<Booking/>} />
          <Route path='/price' element={<Price/>} />
          <Route path='/services' element={<Services/>} />
          <Route path='/appointment' element={<Appointment/>} />
          <Route path='/readmore' element={<ReadMore />} />
          <Route path='/learnmore' element={<LearnMore />} />
          
         
        </Routes >
        <Footer />
      </Router>
    </>
  );
}

export default App;

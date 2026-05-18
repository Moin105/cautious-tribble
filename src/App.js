import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './Pages/Home';
import About from './Pages/About';
import User from './Pages/User';
import UserDetails from './Pages/UserDetails';
import ReactRoutingGuide from './Components/ReactRoutingGuide';
// import Contact from './pages/Contact';

function App() {
  return (
   <>
     <Router>
       <Routes>
        <Route path="/" element={<Home />} />
         <Route path="/abouts" element={<About />} />
         <Route path="/routes" element={<ReactRoutingGuide />} />
         <Route path="/user" element={<User />} />
         <Route path="/user/:userid" element={<UserDetails />} />
    {/* <Route path="/contact" element={<Contact />} /> */}
      </Routes>
     </Router>
    </>
  );
}

export default App;
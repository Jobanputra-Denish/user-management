
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home'
import Login from './pages/Login';
import About from './pages/About';
import Profile from './components/Profile';
import Contactus from './pages/Contactus';
import Register from './pages/Account';
import Signup from './pages/Signup';
import './App.css';
import Features from './pages/Features';
import AdminLayout from './Dashboard/Admin/AdminLayout';
import GetAllUsers from './Dashboard/Admin/GetAllUsers';

function App() {
      return (

            <Router>
                  <Navbar />
                  <Routes>

                        <Route path='/' element={<Home />} />
                        <Route path="/login" element={<Login />} />
                        <Route path="/about" element={<About />} />
                        <Route path="/profile" element={<Profile />} />
                        <Route path="/features" element={<Features />} />
                        <Route path="/contact" element={<Contactus />} />
                        <Route path='/register' element={<Register />} />
                        <Route path='/signup' element={<Signup />} />

                        <Route path='/dashboardadmin' element={<AdminLayout />}>
                        <Route path='All-users' element={<GetAllUsers />} />
                         </Route>
                  </Routes>

                  <>


                        <main>

                              <Footer />

                        </main>
                  </>
            </Router>


      );
}

export default App;

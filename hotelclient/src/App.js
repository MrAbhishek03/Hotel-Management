import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Navbar from './components/pages/Navbar';
import HomePage from './components/pages/home';
import Login from "./components/pages/Login";
import Signup from './components/pages/Registration';
import UserDashboard from "./components/pages/UserDashboard";
import PasswordReset from "./components/pages/ResetPassword";
import EmailReset from "./components/pages/emailchange";
import PrivateRoute from "./components/store/PrivateRoute";
import AuthRoute from "./components/store/AuthRoute";
import Hotel from './components/pages/Hotel';
import Payment from './components/pages/Payment';
import Booking from "./components/pages/Booking";
import Logout from "./components/pages/Logout";



function App() {
  return (
    <>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/hotels" element={<Hotel />} />
          <Route path="/profile" element={<PrivateRoute><UserDashboard /></PrivateRoute>} />
          <Route path="/booking" element={<Booking />} />
          <Route path="/booking/payment" element={<PrivateRoute> <Payment /></PrivateRoute>} />

          <Route path="/logout" element={<PrivateRoute>  <Logout /></PrivateRoute>} />
          <Route path="/login" element={<AuthRoute> <Login /> </AuthRoute>} />
          <Route path="/signup" element={<AuthRoute> <Signup /> </AuthRoute>} />

          <Route path="/reset-password" element={<AuthRoute><PasswordReset /></AuthRoute>} />
          <Route path="/reset-email" element={<PrivateRoute><EmailReset /></PrivateRoute>} />

        </Routes>


      </BrowserRouter>
      {/* <div className="flex items-center justify-center h-screen bg-gray-100">
        <h1 className="text-4xl font-bold text-blue-600">
          Tailwind CSS is working! 🚀
        </h1>
      </div> */}
    </>
  );
}

export default App;

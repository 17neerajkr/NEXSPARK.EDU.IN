import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import Navbar from "./components/nav/Navbar"
import Footer from "./components/footer/Footer"
import Home from "./pages/home/Home"
import Programs from "./pages/programs/Programs"
import Detail from "./pages/detail/Detail"
import EnrollPrograms from "./pages/enroll/EnrollPrograms"
import SignIn from "./pages/account/signin/SignIn"
import Signup from "./pages/account/signup/Signup"

function App() {
  return (
    <>
      <Router>
        <main className="w-full bg-neutral-50 flex min-h-screen flex-col text-neutral-500">
          {/* Navbar section */}
          <Navbar />

          {/* Routes */}
          <Routes>
            <Route path="/" element={<Home />} />

            {/* Pages */}
            <Route path="/programs" element={<Programs />} />

            {/* Auth */}
            <Route path="/signin" element={<SignIn />} />
            <Route path="/signup" element={<Signup />} />

            {/* Details */}
            <Route path="/program/detail" element={<Detail />} />
            <Route path="/programs/enroll-programs-title" element={<EnrollPrograms />} />

          </Routes>

          {/* Footer Section */}
          <Footer />
        </main>
      </Router>
    </>
  )
}

export default App

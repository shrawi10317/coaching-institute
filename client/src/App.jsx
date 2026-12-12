import { Routes, Route } from "react-router-dom";

import PublicLayout from "./components/common/PublicLayout";
import ProtectedRoute from "./components/admin/ProtectedRoute";

import Home from "./pages/Home";
import About from "./pages/About";
import Courses from "./pages/Courses";
import Faculty from "./pages/Faculty";
import Results from "./pages/Results";
import Gallery from "./pages/Gallery";
import Contact from "./pages/Contact";
import Admission from "./pages/Admission";
import NotFound from "./pages/NotFound";

import AdminLogin from "./pages/admin/AdminLogin";
import Dashboard from "./pages/admin/Dashboard";
import AdminLayout from "./components/admin/AdminLayout";
import AdminPlaceholder from "./pages/admin/AdminPlaceholder";

function App() {
  return (
    <Routes>
      {/* Public website: has the navbar and footer */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/faculty" element={<Faculty />} />
        <Route path="/results" element={<Results />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/admission" element={<Admission />} />
        <Route path="*" element={<NotFound />} />
      </Route>

      {/* Admin login: no navbar or footer */}
      <Route path="/admin/login" element={<AdminLogin />} />

           {/* Admin pages: only for a logged-in admin */}
      <Route path="/admin" element={<ProtectedRoute />}>
        <Route element={<AdminLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="courses" element={<AdminPlaceholder title="Courses" />} />
          <Route path="faculty" element={<AdminPlaceholder title="Faculty" />} />
          <Route path="results" element={<AdminPlaceholder title="Results" />} />
          <Route path="gallery" element={<AdminPlaceholder title="Gallery" />} />
          <Route path="enquiries" element={<AdminPlaceholder title="Enquiries" />} />
        </Route>
      </Route>
    </Routes>
  );
}

export default App;
import { Routes as RootRouter, Route } from 'react-router';
import { AboutPage, Home } from "./pages/Home";
import ContactPage from './pages/Contacts/Contacts';
import Features from  './pages/Features/Features'
import Blogs from './pages/Blogs/Blogs'
type Props = {};

function Routes({}: Props) {
  return (
    <RootRouter>
      {/* Home page */}
      <Route index element={<Home />} />

      {/* About page */}
      <Route path="/about" element={<AboutPage />} />
            <Route path="/contact-us" element={<ContactPage />} />
            <Route path="/services" element={<Features />} />
            <Route path="/blogs" element={<Blogs />} />

    </RootRouter>
  );
}

export default Routes;

import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import PublicLayout from './components/layout/PublicLayout';
import Home from './pages/public/Home';
import PhaseComingSoon from './pages/public/PhaseComingSoon';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<PublicLayout />}>
          <Route path="/" element={<Home />} />
          <Route
            path="/about"
            element={
              <PhaseComingSoon
                title="About MK Mobile Gallery"
                description="The dedicated About Us page will be built in Phase 3 after your review of the homepage."
              />
            }
          />
          <Route
            path="/products"
            element={
              <PhaseComingSoon
                title="Smartphone Catalogue"
                description="The full searchable and filterable Smartphone Catalogue page will be built in Phase 3."
              />
            }
          />
          <Route
            path="/products/:id"
            element={
              <PhaseComingSoon
                title="Smartphone Details"
                description="The Product Details page with multi-image gallery and full specifications will be built in Phase 3."
              />
            }
          />
          <Route
            path="/contact"
            element={
              <PhaseComingSoon
                title="Contact MK Mobile Gallery"
                description="The dedicated Contact & Store Location page will be built in Phase 3."
              />
            }
          />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

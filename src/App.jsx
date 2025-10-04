import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./Layout";
import Home from "./pages/Home";
import AboutUs from "./pages/About";
import ContactUs from "./pages/ContactUs";
import Careers from "./pages/Careers";
import Blog from "./pages/resources/Blog";
import FreeGuides from "./pages/resources/FreeGuides";
import EventsWebinars from "./pages/resources/EventsWebinars";
import StudentTestimonials from "./pages/successStories/StudentTestimonials";
import PlacementStatistics from "./pages/successStories/PlacementStatistics";
import AlumniNetwork from "./pages/successStories/AlumniNetwork";
import ProgramOverview from "./pages/programs/ProgramOverview";
import Certifications from "./pages/programs/Certifications";
import ToolsCovered from "./pages/programs/ToolsCovered";
import InternshipDetails from "./pages/programs/InternshipDetails";
import CareerOutcomes from "./pages/programs/CareerOutcomes";
import FuturePrograms from "./pages/programs/FuturePrograms";
import Eligibility from "./pages/Admissions/Eligibility";
import HowToApply from "./pages/Admissions/HowToApply";
import FeeStructure from "./pages/Admissions/FeeStructure";
import UpcomingBatches from "./pages/Admissions/UpcomingBatches";
import DefenseRND from "./pages/ResearchPartnerships/DefenseRND";
import Collaborations from "./pages/ResearchPartnerships/Collaborations";
import CybersecurityProduct from "./pages/ResearchPartnerships/CybersecurityProduct";


const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={
            <>
              <Home />
            </>
          } />
          <Route path="about" element={<AboutUs />} />
          {/* programs */}
          <Route path="/programs" element={<>
          </>
          } />
          <Route path="/programs/osl/overview" element={<ProgramOverview/>} />
          <Route path="/programs/osl/certifications" element={<Certifications/>} />
          <Route path="/programs/osl/tools" element={<ToolsCovered/>} />
          <Route path="/programs/osl/internship" element={<InternshipDetails/>} />
          <Route path="/programs/osl/career" element={<CareerOutcomes/>} />
          <Route path="/programs/future" element={<FuturePrograms/>} />
          {/* Admissions */}
          <Route path="/admissions" element={<>
          </>
          } />
          <Route path="/admissions/eligibility" element={<Eligibility/>} />
          <Route path="/admissions/apply" element={<HowToApply/>} />
          <Route path="/admissions/fees" element={<FeeStructure/>} />
          <Route path="/admissions/batches" element={<UpcomingBatches/>} />


          <Route path="/research" element={<>
          </>
          } />
          <Route path="/research/defense-rd" element={<DefenseRND/>} />
          <Route path="/research/collaborations" element={<Collaborations/>} />
          <Route path="/research/product-development" element={<CybersecurityProduct/>} />
          {/* successStories */}
          <Route path="/successStories" element={<>
          </>
          } />
          <Route path="/success-stories/student-testimonials" element={<StudentTestimonials/>} />
          <Route path="/success-stories/placement-statistics" element={<PlacementStatistics/>} />
          <Route path="/success-stories/alumni-network" element={<AlumniNetwork/>} />
          <Route path="/resources" element={<>
          </>
          } />
          <Route path="/resources/blog" element={<Blog/>} />
          <Route path="/resources/free-guides" element={<FreeGuides/>} />
          <Route path="/resources/events-webinars" element={<EventsWebinars/>} />
          {/* Contactus */}
          <Route path="careers" element={<Careers/>} />
          <Route path="contact" element={<ContactUs/>} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default App;

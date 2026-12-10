import {
  BrowserRouter,
  Routes,
  Route,
  Navigate
} from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Events from "./pages/Events";
import CreateEvent from "./pages/CreateEvent";
import EditEvent from "./pages/EditEvent";
import EventDetails from "./pages/EventDetails";
import LandingPageBuilder from "./pages/LandingPageBuilder";
import RegistrationFormBuilder from "./pages/RegistrationFormBuilder";
import Tickets from "./pages/Tickets";
import PublicEvent from "./pages/PublicEvent";
import ParticipantsManagement from "./pages/ParticipantsManagement";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />

        <Route path="/login" element={<Login />} />

        <Route path="/register" element={<Register />} />

        <Route path="/dashboard" element={<Dashboard />} />

        <Route path="/events" element={<Events />} />

        <Route path="/events/create" element={<CreateEvent />} />

        <Route path="/events/edit/:id" element={<EditEvent />} />

        <Route path="/events/:id" element={<EventDetails />} />

        <Route path="/event/:slug" element={<PublicEvent />} />

        <Route
          path="/events/:id/landing-page"
          element={<LandingPageBuilder />}
        />

        <Route
          path="/events/:id/registration-form"
          element={<RegistrationFormBuilder />}
        />

        <Route path="/events/:id/tickets" element={<Tickets />} />

        <Route
          path="/events/:id/participants"
          element={<ParticipantsManagement />}
        />

        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
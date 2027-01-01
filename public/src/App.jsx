import Home from "./pages/Home.jsx";
import Collections from "./pages/Collections.jsx";
import Featured from "./pages/Featured.jsx";
import OurStory from "./pages/OurStory.jsx";
import Contact from "./pages/Contact.jsx";

export default function App() {
  const path = window.location.pathname;

  switch (path) {
    case "/collections":
      return <Collections />;
    case "/featured":
      return <Featured />;
    case "/our-story":
      return <OurStory />;
    case "/contact":
      return <Contact />;
    default:
      return <Home />;
  }
}
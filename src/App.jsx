import { BrowserRouter, Routes, Route } from "react-router-dom";
import Template from "./Template";
import Home from "./pages/Home";
import Profile from "./pages/Profile";
import Services from "./pages/Services";
import Portfolio from "./pages/Portfolio";
import Contact from "./pages/Contact";
// import SdMoment from "./pages/SdMoment";
// import SmpMoment from "./pages/SmpMoment";
// import SmkMoment from "./pages/SmkMoment";
// import Hobby from "./pages/Hobby";
// import Tefa from "./pages/Tefa";
// import SumberBelajar from "./pages/SumberBelajar";
// import Pipas from "./pages/Pipas";

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Template/>}>
                    <Route index element={<Home />} />
                    <Route path="profile" element={<Profile />} />
                    <Route path="services" element={<Services />} />
                    <Route path="portfolio" element={<Portfolio />} />
                    <Route path="contact" element={<Contact />} />
                    {/* <Route path="sd-moment" element={<SdMoment />} />
                    <Route path="smp-moment" element={<SmpMoment />} />
                    <Route path="smk-moment" element={<SmkMoment />} />
                    <Route path="hobby" element={<Hobby />} />
                    <Route path="tefa" element={<Tefa />} />
                    <Route path="sumber-belajar" element={<SumberBelajar />} />
                    <Route path="pipas" element={<Pipas />} /> */}
                </Route>
            </Routes>
        </BrowserRouter>
    );
}

export default App;
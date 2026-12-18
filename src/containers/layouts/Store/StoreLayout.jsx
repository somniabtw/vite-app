import './StoreLayout.scss'
import {Route, Routes} from "react-router";
import Home from "../../../pages/Home/Home.jsx";
import AboutUs from "../../../pages/AboutUs/AboutUs.jsx";
import ContactUs from "../../../pages/ContactUs/ContactUs.jsx";
import PageNotFound from "../../../pages/PageNotFound/PageNotFound.jsx";
import CabinetLayout from "../Cabinet/CabinetLayout.jsx";
import Profile from "../../../pages/Cabinet/Profile/Profile.jsx";
import Orders from "../../../pages/Cabinet/Orders/Orders.jsx";
import Favorites from "../../../pages/Cabinet/Favorites/Favorites.jsx";

function StoreLayout()
{
    return (
        <Routes>
            <Route path="/" element={<StoreLayout />} />
            <Route index element={<Home />} />
            <Route path="about-us" element={<AboutUs />} />
            <Route path="contact-us" element={<ContactUs />} />

            <Route path="cabinet" element={<CabinetLayout />}>
                <Route index element={<Profile />} />
                <Route index element={<Orders />} />
                <Route index element={<Favorites />} />
            </Route>


            <Route path="*" element={<PageNotFound />} />
        </Routes>
    );
}

export default StoreLayout;

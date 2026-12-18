import './StoreLayout.scss'
import {Route, Routes} from "react-router";
import Home from "../../../pages/Home/Home.jsx";
import AboutUs from "../../../pages/AboutUs/AboutUs.jsx";
import Contact from "../../../pages/Contact/Contact.jsx";
import PageNotFound from "../../../pages/PageNotFound/PageNotFound.jsx";
import Products from "../../../pages/Products/Products.jsx";
import Testimonials from "../../../pages/Testimonials/Testimonials.jsx";
import mocks from "../../../../public/mocks/mocks.jsx";

function StoreLayout()
{
    return (
        <Routes>
            <Route path="/" element={<StoreLayout />} />
            <Route index element=
            {
                <Home
                    heroSlides={mocks.MOCK_slides}
                    products={mocks.MOCK_products}
                />
            }
            />
            <Route path="about-us" element={<AboutUs />} />
            <Route path="products" element={<Products />} />
            <Route path="testimonials" element={<Testimonials />} />
            <Route path="contact" element={<Contact />} />

            <Route path="*" element={<PageNotFound />} />
        </Routes>
    );
}

export default StoreLayout;

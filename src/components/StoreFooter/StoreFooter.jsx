import './StoreFooter.scss'
import {Link} from "react-router";
import {useEffect, useState} from "react";

const StoreFooter = (props) =>
{
    const [socialLinks, setSocialLinks] = useState([]);
    const [contactEmail, setContactEmail] = useState("");

    useEffect(() =>
    {
        const load = () =>
        {
            const contactEmail = props.contactInfo.find(item => item.type === 'email');

            setSocialLinks(props.socialLinks ?? []);
            setContactEmail(contactEmail || "");
        };

        load();
    }, [props.socialLinks, props.contactInfo]);

    return (
        <footer className="bg-dark  pt-8 footer">
            <div className="container">
                <div className="row">
                    <div className="col-lg-4 col-md-4 col-12">
                        <a className="navbar-brand" href="#">
                            <span className="d-flex flex-column text-uppercase text-xs fw-bold lh-sm">
                                <span className="" style={{letterSpacing: '.12rem'}}>Furnish</span>
                                <span>Template</span>
                            </span>
                        </a>
                    </div>
                    <div className="col-lg-8 col-md-6 mb-4 d-flex justify-content-start justify-content-md-end gy-4">
                        <ul className="list-unstyled lh-lg d-flex flex-column flex-md-row gap-4">
                            <li><Link to="/" className=" ft-links text-decoration-none">Home</Link></li>
                            <li><Link to="services" className=" ft-links text-decoration-none">Services</Link></li>
                            <li><Link to="products" className=" ft-links text-decoration-none">Products</Link></li>
                            <li><Link to="about-us" className=" ft-links text-decoration-none">About Us</Link></li>
                            <li><Link to="contact-us" className=" ft-links text-decoration-none">Contact</Link></li>
                        </ul>
                    </div>
                    <div className="row justify-content-center align-items-center pt-lg-8 pb-4">
                        <div className="col-lg-6 col-md-6 mb-4">
                            <h2 className="display-3 text-white">We Design all over the world</h2>
                        </div>
                        <div className="col-lg-6 col-md-6 mb-4">
                            <div className="d-flex gap-3 justify-content-start justify-content-lg-end">
                                {
                                    socialLinks.map((item, index) =>
                                    (
                                        <a href={item.url} className="btn btn-outline-light btn-icon" key={index}>
                                            <i className={"bi bi-" + item.name.toLowerCase()}></i>
                                        </a>
                                    ))
                                }
                            </div>
                        </div>
                    </div>
                    <div className="row justify-content-center align-items-center py-lg-8">
                        <div className="col-lg-6 col-md-6 mb-4">
                            <div className="d-flex flex-column">
                                <span>Email Id</span>
                                <span className="h3 fw-light">{contactEmail.data}</span>
                            </div>
                        </div>

                        <div className="col-lg-6 col-md-6 mb-4">
                            <div className="d-flex gap-3 justify-content-lg-end">
                                <a href="#" className="btn btn-outline-light">Contact us</a>
                            </div>
                        </div>
                    </div>
                    <hr className="bg-secondary"/>
                    <div className="row pb-3">
                        <div className="col-md-6 text-center text-md-start">
                            <p className=" mb-0">&copy; 2025 Furnish. Developed by <a href="https://codescandy.com"
                                                                                      className="text-white"
                                                                                      target="_blank">CodesCandy</a> •
                                Distributed by <a href="https://themewagon.com" className="text-white"
                                                  target="_blank">ThemeWagon</a>. All rights reserved.</p>
                        </div>
                        <div className="col-md-6 text-center text-md-end">
                            <a href="#" className=" ft-links text-decoration-none me-3">Privacy Policy</a>
                            <a href="#" className=" ft-links text-decoration-none">Terms of Service</a>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default StoreFooter;

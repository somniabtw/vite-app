import './StoreNavbar.scss';
import { Navbar } from "react-bootstrap";
import { Link } from "react-router";
import { useState, useEffect } from "react";
import StoreOffcanvas from "../StoreOffcanvas/StoreOffcanvas.jsx";

const StoreNavbar = (props) => {
    const [show, setShow] = useState(false);
    const [phone, setPhone] = useState(null);

    useEffect(() =>
    {
        const loadPhone = () =>
        {
            const phoneInfo = props.contactInfo.find(item => item.type === 'phone');

            setPhone(phoneInfo || null);
        }

        loadPhone();
    });

    return (
        <>
            <Navbar className="navbar navbar-expand-lg bg-white shadow-sm px-4 py-3 navbar-custom">
                <div className="container-fluid px-0">

                    {/* Brand */}
                    <Link className="navbar-brand" to="/">
                        <span className="d-flex flex-column text-uppercase text-xs fw-bold lh-sm">
                            <span style={{ letterSpacing: '.12rem' }}>Furnish</span>
                            <span>Template</span>
                        </span>
                    </Link>

                    {/* Navigation Links */}
                    <div className="mx-auto d-lg-block d-none">
                        <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                            <li className="nav-item">
                                <Link className="nav-link active" to="/">
                                    Home
                                </Link>
                            </li>

                            <li className="nav-item">
                                <Link className="nav-link" to="about-us">
                                    About us
                                </Link>
                            </li>

                            <li className="nav-item">
                                <Link className="nav-link" to="products">
                                    Products
                                </Link>
                            </li>

                            <li className="nav-item">
                                <Link className="nav-link" to="testimonials">
                                    Testimonials
                                </Link>
                            </li>

                            <li className="nav-item">
                                <Link className="nav-link" to="contact">
                                    Contact
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Phone & Menu Button */}
                    <div className="d-flex align-items-center gap-4">

                        {phone && (
                            <span className="d-flex align-items-center gap-2 fw-bold">
                                <i className={"bi " + phone.icon}></i>
                                <span>{phone.data}</span>
                            </span>
                        )}

                        <button
                            type="button"
                            className="btn p-0 border-0"
                            onClick={() => setShow(true)}
                            aria-label="Open menu"
                        >
                            <i className="bi bi-list fs-3"></i>
                        </button>

                    </div>
                </div>
            </Navbar>

            {/* Offcanvas Menu */}
            <StoreOffcanvas
                show={show}
                handleClose={() => setShow(false)}
            />
        </>
    );
};

export default StoreNavbar;
import './StoreNavbar.scss'
import {Navbar} from "react-bootstrap";
import {Link} from "react-router";

const StoreNavbar = () => {
    return (
        <Navbar className="navbar navbar-expand-lg bg-white shadow-sm px-4 py-3 navbar-custom">
            <div className="container-fluid px-0">
                <Link className="navbar-brand" to="/">
                    <span className="d-flex flex-column text-uppercase text-xs fw-bold lh-sm">
                        <span style={{ letterSpacing: '.12rem' }}>Furnish</span>
                        <span>Template</span>
                    </span>
                </Link>

                <div className="mx-auto d-lg-block d-none">
                    <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                        <li className="nav-item">
                            <Link to="/">Home</Link>
                        </li>
                        <li className="nav-item">
                            <Link to="about-us">About us</Link>
                        </li>
                        <li className="nav-item">
                            <Link to="products">Products</Link>
                        </li>
                        <li className="nav-item">
                            <Link to="Testimonials">Testimonials</Link>
                        </li>
                        <li className="nav-item">
                            <Link to="contact-us">Contact</Link>
                        </li>
                    </ul>
                </div>
                <div className="d-flex align-items-center gap-4">
                    <span className="d-flex align-items-center gap-2 fw-bold">
                        <span>
                            <i className="bi bi-telephone"></i>
                        </span>
                        <span>+901234576</span>
                    </span>
                    <a
                        href="#offcanvasExample"
                        data-bs-toggle="offcanvas"
                        role="button"
                        aria-controls="offcanvasExample"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor"
                             className="bi bi-list" viewBox="0 0 16 16">
                            <path fillRule="evenodd"
                                  d="M2.5 12a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5m0-4a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5m0-4a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5"
                            />
                        </svg>
                    </a>
                </div>
            </div>
        </Navbar>
    );
};

export default StoreNavbar;

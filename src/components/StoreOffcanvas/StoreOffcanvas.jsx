import './StoreOffcanvas.scss';
import { Link } from "react-router";

const StoreOffcanvas = () => {
    return (
        <div
            className="offcanvas offcanvas-end"
            tabIndex="-1"
            id="offcanvasExample"
            aria-labelledby="offcanvasExampleLabel"
        >
            <div className="offcanvas-header px-4">
                <Link className="navbar-brand" to="/">
                    <span className="d-flex flex-column text-uppercase text-xs fw-bold lh-sm">
                        <span style={{ letterSpacing: '.12rem' }}>Furnish</span>
                        <span>Template</span>
                    </span>
                </Link>

                <button
                    type="button"
                    className="btn-close"
                    data-bs-dismiss="offcanvas"
                    aria-label="Close"
                />
            </div>

            <div className="offcanvas-body">
                <div className="navbar-custom">
                    <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                        <li className="nav-item">
                            <Link to="/">Home</Link>
                        </li>
                        <li className="nav-item">
                            <Link to="/about-us">About us</Link>
                        </li>
                        <li className="nav-item">
                            <Link to="/products">Products</Link>
                        </li>
                        <li className="nav-item">
                            <Link to="/Testimonials">Testimonials</Link>
                        </li>
                        <li className="nav-item">
                            <Link to="/contact-us">Contact</Link>
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    );
};

export default StoreOffcanvas;
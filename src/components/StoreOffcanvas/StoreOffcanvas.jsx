import './StoreOffcanvas.scss';
import { Link } from "react-router";
import { Offcanvas } from "react-bootstrap";

const StoreOffcanvas = ({ show, handleClose }) => {
    return (
        <Offcanvas
            show={show}
            onHide={handleClose}
            placement="end"
        >
            <Offcanvas.Header className="px-4" closeButton>
                <Link className="navbar-brand" to="/">
                    <span className="d-flex flex-column text-uppercase text-xs fw-bold lh-sm">
                        <span style={{ letterSpacing: '.12rem' }}>Furnish</span>
                        <span>Template</span>
                    </span>
                </Link>
            </Offcanvas.Header>

            <Offcanvas.Body>
                <div className="navbar-custom">
                    <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                        <li className="nav-item">
                            <Link to="/" onClick={handleClose}>Home</Link>
                        </li>
                        <li className="nav-item">
                            <Link to="/about-us" onClick={handleClose}>About us</Link>
                        </li>
                        <li className="nav-item">
                            <Link to="/products" onClick={handleClose}>Products</Link>
                        </li>
                        <li className="nav-item">
                            <Link to="/Testimonials" onClick={handleClose}>Testimonials</Link>
                        </li>
                        <li className="nav-item">
                            <Link to="/contact-us" onClick={handleClose}>Contact</Link>
                        </li>
                    </ul>
                </div>
            </Offcanvas.Body>
        </Offcanvas>
    );
};

export default StoreOffcanvas;
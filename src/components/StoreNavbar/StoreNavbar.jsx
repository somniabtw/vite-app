import './StoreNavbar.scss'
import { Navbar } from "react-bootstrap";
import { Link } from "react-router";
import { useState } from "react";
import StoreOffcanvas from "../StoreOffcanvas/StoreOffcanvas.jsx";

const StoreNavbar = () => {
    const [show, setShow] = useState(false);

    return (
        <>
            <Navbar className="navbar navbar-expand-lg bg-white shadow-sm px-4 py-3 navbar-custom">
                <div className="container-fluid px-0">
                    <Link className="navbar-brand" to="/">
                        <span className="d-flex flex-column text-uppercase text-xs fw-bold lh-sm">
                            <span style={{ letterSpacing: '.12rem' }}>Furnish</span>
                            <span>Template</span>
                        </span>
                    </Link>

                    <div className="mx-auto d-lg-block d-none">
                        {/* Your navigation links */}
                    </div>

                    <div className="d-flex align-items-center gap-4">
                        <span className="d-flex align-items-center gap-2 fw-bold">
                            <i className="bi bi-telephone"></i>
                            <span>+901234576</span>
                        </span>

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

            <StoreOffcanvas show={show} handleClose={() => setShow(false)} />
        </>
    );
};

export default StoreNavbar;
import './CabinetLayout.scss';
import {Outlet} from "react-router";

const CabinetLayout = () =>
{
    return (
        <>
            <Outlet />
        </>
    );
};

export default CabinetLayout;
import './CabinetLayout.scss';
import {Outlet} from "react-router";

const CabinetLayout = (props) =>
{
    return (
        <>
            <Outlet />
        </>
    );
};

export default CabinetLayout;
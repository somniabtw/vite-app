import './Store.css'
import CategoryContainer from "../../CategoryContainer/CategoryContainer.jsx";
import {ToastContainer, toast, Bounce} from "react-toastify";


function Store()
{
    return (
        <>
            <CategoryContainer/>

            <ToastContainer
                position="top-right"
                autoClose={5000}
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick={false}
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="light"
                transition={Bounce}
            />
        </>
    );
}

export default Store;

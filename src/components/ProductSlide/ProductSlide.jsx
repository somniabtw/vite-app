import './ProductSlide.scss';
import {Link} from "react-router";

const ProductSlide = (props) => (
    <div className="swiper-slide">
        <div className="product-card">
            <Link to="products">
                <img
                    src={props.product.image}
                    alt={props.product.name}
                    className="img-fluid product-image"
                />
            </Link>
            <div className="text-center product-info">
                <h3 className="mt-3 h5">
                    <a href="/products">
                        {props.product.name}
                    </a>
                </h3>
                <div className="product-price">
                    <span className="old-price">
                        {props.product.oldPrice}
                    </span>
                    <span className="current-price">
                        {props.product.price}
                    </span>
                </div>
            </div>
        </div>
    </div>
);

export default ProductSlide;
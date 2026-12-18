import './Details.scss';

const Details = (props) =>
{
    return (
        <div className="hero-details">
            <p>{props.description}</p>
            <span className="hero-price">
                {props.price}
            </span>
            <a href="/products" className="btn btn-primary">
                View Details
            </a>
        </div>
    );
};

export default Details;
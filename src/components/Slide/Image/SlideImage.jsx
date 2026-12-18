import './SlideImage.scss';

const SlideImage = (props) =>
{
    return (
        <div className="hero-image-wrapper">
            <img
                src={props.image}
                alt={props.title}
                className="hero-image"
            />
        </div>
    );
};

export default SlideImage;
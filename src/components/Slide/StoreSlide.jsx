import './StoreSlide.scss';

import Heading from './Heading/Heading.jsx';
import Details from './Details/Details.jsx';
import SlideImage from './Image/SlideImage.jsx';

const StoreSlide = ({ slide }) => {
    return (
        <div className="swiper-slide">
            <div className="hero-slide">

                <Heading
                    discount={slide.discount}
                    title={slide.title}
                />

                <SlideImage
                    image={slide.image}
                    title={slide.title}
                />

                <Details
                    description={slide.description}
                    price={slide.price}
                />

            </div>
        </div>
    );
};

export default StoreSlide;
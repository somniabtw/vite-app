
import { useEffect, useRef } from 'react';
import Swiper from 'swiper/bundle';

import 'swiper/css/bundle';
import './Home.scss';

const Home = () => {
    const heroSwiperRef = useRef(null);
    const productsSwiperRef = useRef(null);

    useEffect(() => {
        if (!heroSwiperRef.current || !productsSwiperRef.current) return;

        const heroElement = heroSwiperRef.current;
        const productsElement = productsSwiperRef.current;

        const heroSwiper = new Swiper(heroElement, {
            speed: 800,
            slidesPerView: 1,
            spaceBetween: 30,
            loop: true,

            autoplay: {
                delay: 3000,
                disableOnInteraction: false,
            },

            navigation: {
                nextEl: heroElement.querySelector('.swiper-button-next'),
                prevEl: heroElement.querySelector('.swiper-button-prev'),
            },
        });

        const productsSwiper = new Swiper(productsElement, {
            speed: 500,
            slidesPerView: 1,
            spaceBetween: 30,

            pagination: {
                el: productsElement.querySelector('.swiper-pagination'),
                clickable: true,
            },

            breakpoints: {
                480: {
                    slidesPerView: 2,
                },
                768: {
                    slidesPerView: 3,
                },
                1024: {
                    slidesPerView: 3,
                },
            },
        });

        return () => {
            heroSwiper.destroy(true, true);
            productsSwiper.destroy(true, true);
        };
    }, []);

    const products = [
        {
            image: '/assets/images/product-img-1.jpg',
            name: 'Modern Chair',
            oldPrice: '$59.00',
            price: '$29.00',
        },
        {
            image: '/assets/images/product-img-2.jpg',
            name: 'Floor Lamp',
            oldPrice: '$95.00',
            price: '$89.00',
        },
        {
            image: '/assets/images/product-img-5.jpg',
            name: 'High Back Boss Chair',
            oldPrice: '$78.00',
            price: '$68.00',
        },
        {
            image: '/assets/images/product-img-6.jpg',
            name: 'Fancy Metal Clock',
            oldPrice: '$58.00',
            price: '$38.00',
        },
        {
            image: '/assets/images/product-img-3.jpg',
            name: 'Comfort Chair',
            oldPrice: '$38.00',
            price: '$28.00',
        },
    ];

    const slides = [
        {
            image: '/assets/images/slider/slider-img-2.png',
            discount: '20% Sale',
            title: 'Comfy Sofa Home-Office',
            description: 'Comfortable and stylish sofa for your home office.',
            price: '$50',
        },
        {
            image: '/assets/images/slider/slider-img-1.png',
            discount: '10% Sale',
            title: 'Exchange your old furniture',
            description: 'Save up to $50 for your home office.',
            price: '$45',
        },
        {
            image: '/assets/images/slider/slider-img-3.png',
            discount: '25% Sale',
            title: 'Crafted royal comfort sofa',
            description: 'Experience the elegance of timeless craftsmanship.',
            price: '$89',
        },
    ];

    return (
        <main className="home-page">
            {/* HERO SLIDER */}
            <section className="home-hero">
                <div className="container">
                    <div className="row justify-content-center">
                        <div className="col-12 col-xxl-10">
                            <div className="swiper hero-swiper" ref={heroSwiperRef}>
                                <div className="swiper-wrapper">
                                    {slides.map((slide, index) => (
                                        <div className="swiper-slide" key={index}>
                                            <div className="hero-slide">
                                                {/* Heading */}
                                                <div className="hero-heading">
                                                    <h1>{slide.discount}</h1>
                                                    <h2>{slide.title}</h2>
                                                </div>
                                                {/* Furniture image */}
                                                <div className="hero-image-wrapper">
                                                    <img
                                                        src={slide.image}
                                                        alt={slide.title}
                                                        className="hero-image"
                                                    />
                                                </div>
                                                {/* Description and CTA */}
                                                <div className="hero-details">
                                                    <p>{slide.description}</p>
                                                    <span className="hero-price">
                                                        {slide.price}
                                                    </span>
                                                    <a href="/products" className="btn btn-primary">
                                                        View Details
                                                    </a>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                                {/* Navigation */}
                                <div className="swiper-button-prev"></div>
                                <div className="swiper-button-next"></div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* FAVORITE COLLECTION */}
            <section className="home-products py-lg-10 py-5 bg-white">
                <div className="container">
                    <div className="row mb-md-5 mb-4">
                        <div className="col-lg-6">
                            <h2 className="display-4">
                                Our Favorite Collection
                            </h2>
                            <p className="mb-0 lead">
                                We are inspired by the realities of life today,
                                in which traditional divides between personal
                                and professional space are more fluid.
                            </p>
                        </div>
                    </div>
                    <div className="swiper" ref={productsSwiperRef}>
                        <div className="swiper-wrapper">
                            {products.map((product, index) => (
                                <div className="swiper-slide" key={index}>
                                    <div className="product-card">
                                        <a href="/products">
                                            <img
                                                src={product.image}
                                                alt={product.name}
                                                className="img-fluid product-image"
                                            />
                                        </a>
                                        <div className="text-center product-info">
                                            <h3 className="mt-3 h5">
                                                <a href="/products">
                                                    {product.name}
                                                </a>
                                            </h3>
                                            <div className="product-price">
                                                <span className="old-price">
                                                    {product.oldPrice}
                                                </span>
                                                <span className="current-price">
                                                    {product.price}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className="swiper-pagination"></div>
                    </div>
                </div>
            </section>
            {/* TESTIMONIAL */}
            <section
                className="home-testimonial py-lg-11 py-6"
                style={{
                    backgroundImage: "url('/assets/images/couch-with-cushions-glass-table.jpg')",
                    backgroundRepeat: 'no-repeat',
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                }}
            >
                <div className="container">
                    <div className="row justify-content-center align-items-center">
                        <div className="col-lg-8">
                            <div className="card border-0 shadow-lg rounded-0">
                                <div className="card-body p-5 p-lg-6 text-center">
                                    <p className="fst-italic mb-4">
                                        "Lorem ipsum dolor sit amet, consectetur
                                        adipiscing elit, sed do eiusmod tempor
                                        incididunt ut labore et dolore magna aliqua.
                                        Ut enim ad minim veniam, quis nostrud
                                        exercitation ullamco laboris nisi ut
                                        aliquip ex ea commodo consequat."
                                    </p>
                                    <div className="lh-1">
                                        <h4 className="fs-5 mb-2">
                                            John Deo
                                        </h4>
                                        <small className="text-secondary">
                                            CEO, Company Name
                                        </small>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            {/* NEWSLETTER */}
            <section className="home-newsletter py-lg-10 py-5">
                <div className="container">
                    <div className="row justify-content-center">
                        <div className="col-lg-8 text-center">
                            <h2 className="mb-4">
                                Subscribe to our Newsletter
                            </h2>
                            <p className="text-secondary mb-4">
                                Get updates about our latest collections
                                and exclusive offers.
                            </p>
                            <form
                                className="d-flex justify-content-center gap-2 flex-column flex-sm-row"
                                onSubmit={(event) => event.preventDefault()}
                            >
                                <input
                                    type="email"
                                    className="form-control newsletter-input"
                                    placeholder="Enter your email"
                                    required
                                />
                                <button type="submit" className="btn btn-primary">
                                    Subscribe
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
};

export default Home;

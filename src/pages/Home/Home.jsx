
import { useEffect, useRef } from 'react';
import Swiper from 'swiper/bundle';

import 'swiper/css/bundle';
import './Home.scss';
import StoreSlide from "../../components/Slide/StoreSlide.jsx";
import ProductSlide from "../../components/ProductSlide/ProductSlide.jsx";

const Home = (props) => {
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

    return (
        <main className="home-page">

            {/* HERO SLIDER */}

            <section className="home-hero">
                <div className="container">
                    <div className="row justify-content-center">
                        <div className="col-12 col-xxl-10">
                            <div className="swiper hero-swiper" ref={heroSwiperRef}>
                                <div className="swiper-wrapper">
                                    {
                                        props.heroSlides.map((slide, index) =>
                                        (
                                            <StoreSlide slide={slide} key={index}/>
                                        ))
                                    }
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
                            {
                                props.products.map((product, index) =>
                                (
                                    <ProductSlide product={product} key={index} />
                                ))
                            }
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

import {Col, Container, Row} from 'react-bootstrap';
import './CategoryContainer.scss';
import CategoryCard from "../../components/CategoryCard/CategoryCard.jsx";
import {useEffect, useState} from "react";
import {toast} from "react-toastify";

const CategoryContainer = () => {
    const API_URL = '';
    const config =
        {
            method: 'GET',
            headers:
                {

                }
        };

    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() =>
    {
        (async () =>
        {
            try
            {
                const response = await fetch(API_URL, config);

                if (!response.ok)
                {
                    throw new Error("Failed to fetch categories.");
                }

                const data = await response.json();

                setCategories(data);
            }
            catch (e)
            {
                toast.error(`Error occurred: ${e.message}`);
            }
            finally
            {
                setLoading(false);
            }
        })();
    }, []);

    if (loading) return (
        <section className="category-section">
            <Container>
                <div className="category-header">
                    <span className="category-subtitle">
                        EXPLORE COLLECTION
                    </span>

                    <h2>Shop by Category</h2>

                    <p>
                        Explore our product collection
                        and find exactly what you need.
                    </p>
                </div>

                <Row className="g-4">
                    {[1, 2, 3, 4].map((item) => (
                        <Col key={item} xs={12} sm={6} lg={3}>
                            <div className="category-skeleton">
                                <div className="skeleton-image"></div>
                                <div className="skeleton-title"></div>
                                <div className="skeleton-text"></div>
                                <div className="skeleton-text short"></div>
                            </div>
                        </Col>
                    ))}
                </Row>
            </Container>
        </section>
    );

    return (
        <section className="category-section">
            <Container>
                <div className="category-header">
                    <span className="category-subtitle">
                        EXPLORE COLLECTION
                    </span>

                    <h2>Shop by Category</h2>

                    <p>
                        Explore our product collection
                        and find exactly what you need.
                    </p>
                </div>

                <Row className="g-4">
                    {
                        categories.map((category) =>
                        (
                            <CategoryCard
                                title={category.name} key={category.id}
                                imgSrc={category.image} imgAlt={category.name}
                                desc={category.description}
                            />
                        ))
                    }
                </Row>
            </Container>
        </section>
    );
};

export default CategoryContainer;
import './CategoryCard.scss';
import {Card, Col} from "react-bootstrap";

let CategoryCard = (props) =>
{
    return (
        <Col xs={12} sm={6} md={4} lg={3}>
            <Card className={"category-card h-100" + (props.className || "")}>
                <div className="category-image">
                    <Card.Img
                        src={props.imgSrc ?? 'https://placehold.co/600x400'}
                        alt={props.imgAlt ?? 'Image'}
                    />
                </div>
                <Card.Body>
                    <Card.Title>{props.title}</Card.Title>
                    <Card.Text>
                        {props.desc}
                    </Card.Text>
                    <a href={props.href} className="category-link">
                        Explore category →
                    </a>
                </Card.Body>
            </Card>
        </Col>
    )
};

export default CategoryCard;
import './Heading.scss';

const Heading = (props) =>
{
    return (
        <div className="hero-heading">
            <h1>{props.discount}</h1>
            <h2>{props.title}</h2>
        </div>
    );
};

export default Heading;
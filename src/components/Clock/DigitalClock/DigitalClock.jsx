import './DigitalClock.scss';

let DigitalClock = (props) =>
{
    return (
        <div className="digital-clock-container">
            <p className="clock-time">{props.hours}-{props.minutes}-{props.seconds}</p>
        </div>
    );
}

export default DigitalClock;
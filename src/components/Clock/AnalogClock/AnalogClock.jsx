
import './AnalogClock.scss';

const AnalogClock = ({ hours, minutes, seconds }) => {
    const hourAngle = ((Number(hours) % 12) * 30) +
        (Number(minutes) * 0.5);

    const minuteAngle = (Number(minutes) * 6) +
        (Number(seconds) * 0.1);

    const secondAngle = Number(seconds) * 6;

    return (
        <div className="analog-clock-container">
            <div className="analog-clock">

                {/* Hour markers */}
                {Array.from({ length: 12 }, (_, i) => (
                    <div
                        key={i}
                        className="clock-marker"
                        style={{
                            transform: `rotate(${i * 30}deg)`
                        }}
                    >
                        <span>{i === 0 ? 12 : i}</span>
                    </div>
                ))}

                {/* Clock hands */}
                <div
                    className="clock-hand hour-hand"
                    style={{
                        transform: `rotate(${hourAngle}deg)`
                    }}
                />

                <div
                    className="clock-hand minute-hand"
                    style={{
                        transform: `rotate(${minuteAngle}deg)`
                    }}
                />

                <div
                    className="clock-hand second-hand"
                    style={{
                        transform: `rotate(${secondAngle}deg)`
                    }}
                />

                {/* Center */}
                <div className="clock-center" />

            </div>
        </div>
    );
};

export default AnalogClock;

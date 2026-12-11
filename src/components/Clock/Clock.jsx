import './Clock.scss';
import {useEffect, useState} from "react";
import DigitalClock from "./DigitalClock/DigitalClock.jsx";
import AnalogClock from "./AnalogClock/AnalogClock.jsx";

let Clock = (props) =>
{
    const [currentHours, setCurrentHours] = useState("00");
    const [currentMinutes, setCurrentMinutes] = useState("00");
    const [currentSeconds, setCurrentSeconds] = useState("00");

    useEffect(() => {
        const updateTime = () => {
            const currentDate = new Date();

            const hours = String(currentDate.getHours()).padStart(2, '0');
            const minutes = String(currentDate.getMinutes()).padStart(2, '0');
            const seconds = String(currentDate.getSeconds()).padStart(2, '0');
            setCurrentHours(hours);
            setCurrentMinutes(minutes);
            setCurrentSeconds(seconds);
        };

        updateTime();

        const interval = setInterval(updateTime, 1000);

        return () => clearInterval(interval);
    }, []);

    return (
        <div className="clock-container">
            <h3 className="clock-header">{props.title}</h3>
            {
                props.mode === 'digital' &&  <DigitalClock
                    hours={currentHours}
                    minutes={currentMinutes}
                    seconds={currentSeconds}/>
            }
            {
                props.mode === 'analog' &&  <AnalogClock
                    hours={currentHours}
                    minutes={currentMinutes}
                    seconds={currentSeconds}/>
            }
        </div>
    );
}

export default Clock;
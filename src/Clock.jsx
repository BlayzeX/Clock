import { useState, useEffect } from "react";
function Clock(){
    const [time, setTime] = useState(new Date());
    useEffect(() => {
        const intervalId = setInterval(() => {
            setTime(new Date());
        }, 1000);
        return() => {
            clearInterval(intervalId);
        };
    }, []);

    function showTime() {
        let hours = time.getHours();
        const minutes = time.getMinutes();
        const seconds = time.getSeconds();
        const meridiem = hours >= 12 ? "PM" : "AM";
        hours = hours % 12 || 12;

        return `${padZero(hours)}:${padZero(minutes)}:${padZero(seconds)} ${padZero(meridiem)}`;
    }
    function padZero(number){
        return(number < 10 ? "0" : "") + number;
    }
    return(
    <div>
        <div className="container">
            <span className="numbers">{showTime()}</span>
        </div>
    </div>
    );
}
export default Clock;
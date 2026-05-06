const endDate = new Date("29 April,2026 15:45:00").getTime();
const startDate = new Date().getTime();

let x = setInterval(function updateTimer() {
    const currentDate = new Date().getTime();

    const distanceCovered = currentDate - startDate;
    const distancePending = endDate - currentDate;



    //calculate days,min,hrs,secs
    //1day = 24* 60 *60 *1000 ms;
    const oneDayInMillis = (24 * 60 * 60 * 1000);
    const oneHourInMillis = (60 * 60 * 1000);
    const oneMinInMillis = (60 * 1000);
    const oneSecInMillis = (1000);


    const days = Math.floor(distancePending / (oneDayInMillis));
    const hrs = Math.floor(distancePending % (oneDayInMillis) / (oneHourInMillis));
    const min = Math.floor(distancePending % (oneHourInMillis) / (oneMinInMillis));
    const sec = Math.floor(distancePending % (oneMinInMillis) / (oneSecInMillis));


    //populate in UI
    document.getElementById("days").innerHTML = days;
    document.getElementById("hours").innerHTML = hrs;
    document.getElementById("minutes").innerHTML = min;
    document.getElementById("second").innerHTML = sec;


    //calculate width percentage for progress bar
    const totalDistance = endDate - startDate;
    const percentageDistance = (distanceCovered / totalDistance) * 100;

    //set width for progress bar
    document.getElementById("progress-bar").style.width = percentageDistance + "%";

    if (distancePending < 0) {
        clearInterval(x);
        document.getElementById("countdown").innerHTML = "EXPIERD";
        document.getElementById("progress-bar").style.width = "100%";
    }
}


    , 1000);


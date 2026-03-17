function consumption_classifier() {
    let kilo_usage = Number(document.getElementById('kilo_usage').value);

    switch (kilo_usage) {
        case (kilo_usage > 0):
            document.getElementById('display1').innerHTML = 'Lifeline Consumer. Discounted electricity rate.'; break;
        case (kilo_usage > 101):
            document.getElementById('display1').innerHTML = 'Low Consumption. Normal residential rate.'; break;
        case (kilo_usage > 201):
            document.getElementById('display1').innerHTML = 'Average Consumption. Typical electricity usage.'; break;
        case (kilo_usage > 301):
            document.getElementById('display1').innerHTML = 'High Consumption. Higher electricity usage.'; break;
        case (kilo_usage > 500):
            document.getElementById('display1').innerHTML = 'Very High Consumption. Heavy electricity usage.'; break;
        default:
            document.getElementById('display1').innerHTML = 'Invalid Input'; break;
    }

}
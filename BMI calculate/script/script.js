let form = document.querySelector('form');
form.addEventListener('submit', (e) => {
    e.preventDefault();
    let height = parseInt(document.querySelector('#height').value);
    let weight = parseInt(document.querySelector('#weight').value);
    let res = document.querySelector('#results');
    console.log(height, weight);
    if (height == '' || height < 0 || isNaN(height)) {
        res.innerHTML = ` valid Number NOT A ${height}`;
    } else if (weight == '' || weight < 0 || isNaN(weight)) {
        res.innerHTML = ` valid Number NOT A ${weight}`;
    } else {
        let bmi = (weight / ((height * height) / 10000)).toFixed(2);
        if (bmi < 19) {
            res.innerHTML = `under weight ${bmi}`;
        } else if (bmi > 19 && bmi < 25) {
            res.innerHTML = `normal range ${bmi}`;
        } else {
            res.innerHTML = `overweight ${bmi}`;
        }
    }
})
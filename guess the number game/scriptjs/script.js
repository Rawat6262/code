let randomnum = parseInt((Math.random() * 100) + 1);
let a = document.querySelector('form');
a.addEventListener('submit', function(e) {
    e.preventDefault();
    let user = parseInt(document.querySelector('#guessField').value);
    console.log(user)
})
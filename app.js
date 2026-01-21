const myform = document.getElementById('form');

function myfunction() {
    let number = document.querySelector('#age').value;
    let header = document.querySelector('#header');

    if (number > 10) {
        header.innerHTML = 'Good Job,Submitted';
        header.className='success';
    } else {
        header.innerHTML = 'Try again';
        header.className='error,you are not of age';
    }
}

myform.addEventListener('submit', function (event) {
    event.preventDefault();

    let name = document.getElementById('name').value;
    let age = Number(document.getElementById('age').value);
    let reg_num = document.getElementById('reg_num').value;

    myfunction(); 
});





let button = document.querySelector('.btn');
let name = document.querySelector('.name');
let nameinput = document.querySelector('naimenovanie');

button.addEventListener('click', handle);
function handle() {
    let inputs = document.querySelectorAll("input");
    let input_values = [];
    for (let i = 0; i < inputs.length; i++) {
        input_values.push(inputs[i].value);
    }
    console.log(input_values)
}
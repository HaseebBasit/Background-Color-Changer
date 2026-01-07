var changeCOlor = document.getElementById("colorDisplay");

function colorRed(){
    changeCOlor.style.backgroundColor = 'red';
    changeCOlor.innerHTML='I am red';
}
function colorBlue(){
    changeCOlor.style.backgroundColor = 'blue';
        changeCOlor.innerHTML='I am blue';
}
function colorGreen(){
    changeCOlor.style.backgroundColor = 'green';
        changeCOlor.innerHTML='I am green';
}
function colorYellow(){
    changeCOlor.style.backgroundColor = 'yellow';
        changeCOlor.innerHTML='I am yellow';
}

function clearcolor(){
    changeCOlor.removeAttribute('style');
    changeCOlor.innerHTML='Select button';
}
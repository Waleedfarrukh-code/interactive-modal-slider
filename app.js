const btn = document.querySelector('button');
const div = document.querySelector('div');


btn.addEventListener('click', function () {
    div.style.display = 'block';  
});


div.addEventListener("click", function (event) {
    if (event.target === div) {
        div.style.display = 'none'; 
    }
});

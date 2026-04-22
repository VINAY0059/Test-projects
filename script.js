const button = document.getElementById('colorBtn');
const message = document.getElementById('message');

button.addEventListener('click', () => {
    // Toggle a random background color
    const randomColor = Math.floor(Math.random()*16777215).toString(16);
    document.body.style.backgroundColor = "#" + randomColor;
    
    message.innerText = "Color updated to #" + randomColor + "!";
});
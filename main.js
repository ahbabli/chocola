// document.addEventListener("DOMContentLoaded", () => {
//   let img = document.querySelector('.product-image-container img');
//   img.src = 'https://github.com/ahbabli/ronda/blob/main/ronda.jpg?raw=true';
//   console.log(img.src);
// });


document.addEventListener("DOMContentLoaded", () => {
  let div = document.querySelector('#product-image-placeholder');
  let img = document.createElement('img');
   img.src = "https://github.com/ahbabli/ronda/blob/main/ronda.jpg?raw=true";
   div.appendChild(img);
console.log(div);
});
import './style.css'

const changeButton: Element | null = document.querySelector<HTMLButtonElement>("#changeButton");

const heading: HTMLHeadElement | null = document.querySelector<HTMLHeadingElement>(".heading");

if (heading !== null && changeButton !== null){
  changeButton.addEventListener("click", () =>{
    if (heading.style.backgroundColor === 'lightblue') {
        heading.style.backgroundColor = '';
    } else {
        heading.style.backgroundColor = 'lightblue';
    }
  });
}
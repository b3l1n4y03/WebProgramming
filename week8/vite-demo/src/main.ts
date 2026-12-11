import './style.css'

const changeButton: Element | null = document.querySelector<HTMLButtonElement>("#changeButton");

const heading: HTMLHeadElement | null = document.querySelector<HTMLHeadingElement>(".heading");

const headings : HTMLHeadingElement []= Array.from(document.querySelectorAll<HTMLHeadingElement>(".heading"));

const shoppingList : HTMLUListElement = document.querySelector(".shoppingList");

const addToShoppingList : HTMLButtonElement = document.querySelector<HTMLButtonElement>("#addToShoppingList");

const inputField : HTMLInputElement | null = document.querySelector<HTMLInputElement>("#inputField");

if (addToShoppingList !== null && shoppingList !== null && inputField !== null){
  addToShoppingList.addEventListener("click", () =>{
    const newLiTag = document.createElement("li")
    // let newRandom = Math.floor(Math.random()*100);
    // newLiTag.innerText = `New Item(${newRandom})`; 
    newLiTag.innerText = inputField.value;
    shoppingList.appendChild(newLiTag);
    inputField.value = "";
  });
}

if (changeButton !== null && heading !== null){
  changeButton.addEventListener("click", () => {
    // if (heading.innerText === "Hello world"){
    //   heading.innerText = "Hello Mars!"
    // } else{
    //   heading.innerText = "Hello World!"
    // }
    headings.forEach(heading => {
      heading.innerText = "Hello all!";
      heading.style.backgroundColor ="#228b22";
    });
  });
}
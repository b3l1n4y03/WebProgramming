import './style.css'

export interface Spell {
    id: number;
    name: string;
    type: string;
    mana: number;
    description: string;
    difficulty: string;
    effectDuration: string;
    isUnforgivable: boolean;
    spellRange: string;
    counterSpell: string;
    alignment: string;
}


const loadDataButton: HTMLButtonElement | null = document.querySelector<HTMLButtonElement>("#LoadDataBtn");
const spellsTableBody: HTMLTableSectionElement | null = document.querySelector<HTMLTableSectionElement>("#spellsTableBody");
const spellsTableHeader: HTMLTableSectionElement | null = document.querySelector<HTMLTableSectionElement>("#spellsTableHeader");

async function fetchSpells(){
  try{
  const response = await fetch("http://localhost:3000/spells");
  if (!response.ok) throw new Error ("Something went wrong");

    const spells: Spell[] = await response.json();
    const columns: ["id", "name", "description", "mana"] = ["id", "name", "description", "mana"];
    if (spellsTableHeader !== null){
      for(let column of columns){
        const headercell : HTMLTableCellElement = document.createElement("th");
        headercell.innerText = column;
        spellsTableHeader.appendChild(headercell);
      }
    }
    if (spellsTableBody !== null){
      spellsTableBody.innerHTML = "";
      for (let spell of spells){
        const newRow : HTMLTableRowElement = document.createElement("tr");
        for (let column of columns){
          const cell: HTMLTableCellElement = document.createElement("td");
          cell.innerText = spell[column].toString();
          newRow.appendChild(cell);
        }
        spellsTableBody.appendChild(newRow);
      }
    }

  } catch (e) {
    console.error(e);
  }
}

if (loadDataButton) {
  loadDataButton.addEventListener("click", () => {
    fetchSpells();
  });
}

window.addEventListener("load", () =>{
  fetchSpells();
});
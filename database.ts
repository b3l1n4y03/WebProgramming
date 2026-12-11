import {ConnectionOptions, Connection, createConnection, RowDataPacket, FieldPacket, ResultSetHeader} from "mysql2/promise";
import harryPotterSpells from "./spells.json";
import { Spell } from "./types";
import { Field } from "mysql2/typings/mysql/lib/parsers/typeCast";

const access: ConnectionOptions = {
    connectionLimit: 10,
    host: "localhost",
    user: "root",
    password: "root",
    database: "harry_potter"
}

let databaseConnection: Connection; 

let spells: Spell[] = harryPotterSpells;

export async function getSpells(q: string = "") {
    // return spells.filter(spell => spell.description.toLowerCase().includes(q) 
    //                            || spell.name.toLowerCase().includes(q) 
    //                            || spell.type.toLowerCase().includes(q))

    if (!q){
        const [rows, fields] : [RowDataPacket[], FieldPacket[]] = await databaseConnection.execute("SELECT * FROM spells");
        return rows as Spell[];
    } else{
        const searchQuery : string = `%${q}`
        const [rows, fields] : [RowDataPacket[], FieldPacket[]] = await databaseConnection.execute(`
            SELECT * FROM spells
            WHERE LOWER(name) LIKE ? OR LOWER(description) LIKE ? OR LOWER(type) LIKE ?;
            `, [searchQuery, searchQuery, searchQuery]);
        return rows as Spell[];
    }
}

export async function getSpellById(id: number) {
    // return spells.find(spell => spell.id === id);
    // SELECT * FROM spells WHERE id = 
    const [rows, fields] : [RowDataPacket[], FieldPacket[]] = await databaseConnection.execute(
        "SELECT * FROM spells WHERE id = ?;",
        [id]
    );

    if (rows.length === 0){
        return undefined;
    }

    return rows[0] as Spell; 
}

export async function createSpell(spell: Spell) {
    // let maxId: number = 0;
    // for (let spell of spells) {
    //     if (spell.id > maxId) {
    //         maxId = spell.id;
    //     }
    // }
    // // let maxId2: number = Math.max(...spells.map(spell => spell.id), 0);
    // spell.id = maxId+1;
    // spells.push(spell);
    // return spell;

    const insertQuery = `
    INSERT INTO spells (name, type, mana, description, difficulty, effectDuration, isUnforgivable, spellRange, counterSpell, alignment)
    VALUES (?,?,?,?,?,?,?,?,?,?)
    `

    const values = [spell.name, spell.type, spell.mana, spell.description, spell.difficulty, spell.effectDuration, spell.isUnforgivable, spell.spellRange, spell.counterSpell, spell.alignment]
    const [result] : [ResultSetHeader, FieldPacket[]] = await databaseConnection.execute(insertQuery, values);

    return await getSpellById(result.insertId);
}

export async function deleteSpell(id: number) {
    // spells = spells.filter(spell => spell.id !== id);
    await databaseConnection.execute(
        "DELETE FROM spells WHERE id = ?;",
        [id]
    );
}

export async function updateSpell(id: number, spellPatch: Spell) {
    // spells = spells.map(spell => spell.id === id ? {...spell, ...spellPatch}  : spell);
    const oldSpell = await getSpellById(id);
    if (oldSpell === undefined){
        throw new Error("spells not found");
    }
    const updatedSpell = {...oldSpell, ...spellPatch}; // Maakt kopie van oldspell object en voegt waarden uit spellPatch toe (of updaten)
    
    const updateQuery = `
    UPDATE spells
        SET name = ?, type = ?, mana = ?, description = ?, difficulty = ?, effectDuration = ?, isUnforgivable = ?, spellRange = ?, counterSpell = ?, alignment = ?
        WHERE id = ?
    `
    const values = [updatedSpell.name, updatedSpell.type, updatedSpell.mana, updatedSpell.description, updatedSpell.difficulty, updatedSpell.effectDuration, updatedSpell.isUnforgivable, updatedSpell.spellRange, updatedSpell.counterSpell, updatedSpell.alignment, updatedSpell.id]
    await databaseConnection.execute(updateQuery, values);

    return updatedSpell;
}

export async function seedDatabase(){
    await databaseConnection.execute("DROP TABLE IF EXISTS spells;");

    const createTableQuery:string = `
        CREATE TABLE IF NOT EXISTS spells (
            id INT AUTO_INCREMENT PRIMARY KEY,
            name VARCHAR(100) NOT NULL,
            type VARCHAR(50) NOT NULL,
            mana INT NOT NULL,
            description TEXT NOT NULL,
            difficulty VARCHAR(50) NOT NULL,
            effectDuration VARCHAR(50),
            isUnforgivable BOOLEAN NOT NULL, 
            spellRange VARCHAR(50),
            counterSpell VARCHAR(100),
            alignment VARCHAR(50)
        );
    `;

    await databaseConnection.execute(createTableQuery);

    console.log("Table created");

    const [rows, fields] : [RowDataPacket[], FieldPacket[]] = await databaseConnection.execute("SELECT COUNT(*) as count FROM spells")

    if (rows[0].count === 0){
        // hier zitten nog geen rijen
        for (let spell of harryPotterSpells){
            const insertQuery : string = `
            INSERT INTO spells
            VALUES(?,?,?,?,?,?,?,?,?,?,?)
            `
            const values = [spell.id, spell.name, spell.type, spell.mana, spell.description, spell.difficulty, spell.effectDuration, spell.isUnforgivable, spell.spellRange, spell.counterSpell, spell.alignment]
        
            await databaseConnection.execute(insertQuery, values);
        }

    } else{
        console.log("Table already contains spells");
    }

    
}

export async function connect(){
    databaseConnection = await createConnection(access);

    console.log("Database connected!");

    await seedDatabase();
}
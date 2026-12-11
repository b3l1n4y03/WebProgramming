interface address{
    street: string;
    houseNumber: number;
    city: string;
    country: string;
}

interface person {
    name: string;
    age: number;
    isAdmin?: boolean;
    address: address;

}

let Belinay: person = {
    name: "Belinay",
    age: 22,
    isAdmin: false,
    address: {
        street: "Lucystreet",
        houseNumber: 69,
        city: "New New California",
        country: "Fallout"
    }
}

let Seppe: person = {
    name: "Seppe",
    age: 22,
    isAdmin: true,
    address: {
        street: "Maximusstreet",
        houseNumber: 420,
        city: "Brotherhood of Steel",
        country: "Fallout"
    }
}

export {}
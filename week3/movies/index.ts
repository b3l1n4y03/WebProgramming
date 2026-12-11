interface Movie {
    title: string;
    year: number;
    actors: string[];
    metascore: number;
    seen?: boolean;
}

const myFavoriteMovie: Movie = {
    title: "The Empire Strikes Back",
    year: 1980,
    actors: ["Mark Hamill", "Harrison Ford", "Carrie Fisher"],
    metascore: 82,
    seen: true,
}

const myWorstMovie: Movie = {
    title: "The Rise of Skywalker",
    year: 2019,
    actors: ["Daisy Ridley", "Adam Driver", "John Boyega"],
    metascore: 53,
    seen: true,
}

const myLastMovie: Movie = {
  title: "The Great Gatsby",
  year: 2013,
  actors: ["Leonardo DiCaprio", "Carey Mulligan", "Joel Edgerton", "Tobey Maguire"],
  metascore: 74,
  seen: true,
};

function wasMovieMadeInThe90s(movie: Movie): boolean {
  return movie.year >= 1990 && movie.year < 2000;
}



console.log("My favorite movie:");
console.log(myFavoriteMovie.title, myFavoriteMovie.year);
console.log("Actors: ", myFavoriteMovie.actors);
console.log("Metascore: ", myFavoriteMovie.metascore);
console.log("Seen: ", myFavoriteMovie.seen);

console.log("")

console.log("My worst movie:");
console.log(myWorstMovie.title, myWorstMovie.year);
console.log("Actors: ", myWorstMovie.actors);
console.log("Metascore: ", myWorstMovie.metascore);
console.log("Seen: ", myWorstMovie.seen);

console.log("Was it made in the 90s? ", wasMovieMadeInThe90s(myFavoriteMovie));
console.log("Was it made in the 90s? ", wasMovieMadeInThe90s(myWorstMovie));
console.log("Was it made in the 90s? ", wasMovieMadeInThe90s(myLastMovie));


export {}
interface Movie {
  title: string;
  year: number;
  actors: string[];
  metascore: number;
  seen: boolean;
}

const myFavoriteMovie: Movie = {
  title: "The Empire Strikes Back",
  year: 1980,
  actors: ["Mark Hamill", "Harrison Ford", "Carrie Fisher"],
  metascore: 82,
  seen: true,
};

const myWorstMovie: Movie = {
  title: "The Rise of Skywalker",
  year: 2019,
  actors: ["Daisy Ridley", "Adam Driver", "John Boyega"],
  metascore: 53,
  seen: true,
};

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

function averageMetaScore(movies: Movie[]): number {
  const total = movies.reduce((acc, movie) => acc + movie.metascore, 0);
  return total / movies.length;
}

function fakeMetaScore(movie: Movie, newscore: number): Movie {
  return {...movie, metascore: newscore};
}

function printMovie(movie: Movie, label: string): void {
  console.log(`${label}:`);
  console.log(`${movie.title} (${movie.year})`);
  console.log(`Actors: ${movie.actors.join(", ")}`);
  console.log(`Metascore: ${movie.metascore}`);
  console.log(`Seen: ${movie.seen ? "YES" : "NO"}`);
  console.log();
}

printMovie(myFavoriteMovie, "My favorite movie");
printMovie(myWorstMovie, "My worst movie");
printMovie(myLastMovie, "My last movie");

// Voer functies uit
console.log("Was myFavoriteMovie made in the 90s?", wasMovieMadeInThe90s(myFavoriteMovie));
console.log("Was myWorstMovie made in the 90s?", wasMovieMadeInThe90s(myWorstMovie));
console.log("Was myLastMovie made in the 90s?", wasMovieMadeInThe90s(myLastMovie));

const allMovies = [myFavoriteMovie, myWorstMovie, myLastMovie];
console.log("Average metascore:", averageMetaScore(allMovies));

const newScoreMovie = fakeMetaScore(myWorstMovie, 70);
printMovie(newScoreMovie, "My worst movie with fake metascore");

export {};

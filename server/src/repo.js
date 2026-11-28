
import fs from "fs"
import path from "path"
import { fileURLToPath } from "url"

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const filePath = path.join(__dirname, "..", "filmes.json")

function save(filmes) {
    fs.writeFileSync(filePath, JSON.stringify(filmes, null, 4))
}

export function getMovies() {
    return JSON.parse(fs.readFileSync(filePath, "utf-8"))
}

export function deleteMovie(id) {
    const filmes = getMovies()

    const index = filmes.findIndex(filme => filme.id === id)

    if (index === -1) {
        return false
    }

    filmes.splice(index, 1)
    save(filmes)

    return true
}

export function addMovie(movie) {
    const filmes = getMovies()

    if (filmes.some(film => film.title.toLowerCase() === movie.title.toLowerCase())) {
        return undefined
    }

    const novoFilme = {
        id: Date.now(),
        ...movie
    }

    filmes.push(novoFilme)
    save(filmes)

    return novoFilme
}

export function updateMovie(id, updatedData) {
    const filmes = getMovies()

    const index = filmes.findIndex(filme => filme.id === id)

    if (index === -1) {
        return undefined
    }

    filmes[index] = {
        ...filmes[index],
        ...updatedData,
        id
    }

    save(filmes)

    return filmes[index]
}

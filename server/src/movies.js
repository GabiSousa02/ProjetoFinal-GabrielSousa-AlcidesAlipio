
import { Router } from "express"

import {
    getMovies,
    addMovie,
    deleteMovie,
    updateMovie
} from "./repo.js"

const router = Router()

// Listar filmes
router.get("/", (req, res) => {
    res.status(200).json(getMovies())
})

// Adicionar filme
router.post("/", (req, res) => {
    const { title, year, director, genre, rating } = req.body

    if (
        !title?.trim() ||
        !year ||
        !director?.trim() ||
        !genre?.trim() ||
        rating === undefined ||
        rating === null ||
        rating === ""
    ) {
        return res.status(400).json({
            error: "Dados do filme inválidos"
        })
    }

    if (
        !Number.isFinite(Number(year)) ||
        !Number.isFinite(Number(rating)) ||
        Number(rating) < 0 ||
        Number(rating) > 10
    ) {
        return res.status(400).json({
            error: "Ano ou classificação inválidos"
        })
    }

    if (getMovies().some(movie =>
        movie.title.toLowerCase() === title.trim().toLowerCase()
    )) {
        return res.status(409).json({
            error: "Este filme já existe"
        })
    }

    const movie = addMovie({
        title: title.trim(),
        year: Number(year),
        director: director.trim(),
        genre: genre.trim(),
        rating: Number(rating)
    })

    if (!movie) {
        return res.status(500).json({
            error: "Erro ao adicionar filme"
        })
    }

    return res.status(201).json(movie)
})

// Editar filme
router.put("/:id", (req, res) => {
    const id = Number(req.params.id)

    const { title, year, director, genre, rating } = req.body

    if (
        !Number.isInteger(id) ||
        !title?.trim() ||
        !year ||
        !director?.trim() ||
        !genre?.trim() ||
        rating === undefined ||
        rating === null ||
        rating === ""
    ) {
        return res.status(400).json({
            error: "Dados do filme inválidos"
        })
    }

    if (
        !Number.isFinite(Number(year)) ||
        !Number.isFinite(Number(rating)) ||
        Number(rating) < 0 ||
        Number(rating) > 10
    ) {
        return res.status(400).json({
            error: "Ano ou classificação inválidos"
        })
    }

    const movie = updateMovie(id, {
        title: title.trim(),
        year: Number(year),
        director: director.trim(),
        genre: genre.trim(),
        rating: Number(rating)
    })

    if (!movie) {
        return res.status(404).json({
            error: "Filme não encontrado"
        })
    }

    return res.status(200).json(movie)
})

// Eliminar filme
router.delete("/:id", (req, res) => {
    const id = Number(req.params.id)

    const deleted = deleteMovie(id)

    if (!deleted) {
        return res.status(404).json({
            error: "Filme não encontrado"
        })
    }

    return res.status(204).send()
})

export default router

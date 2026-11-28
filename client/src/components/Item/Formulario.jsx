
import { useEffect, useState } from "react"

const initialForm = {
    title: "",
    year: "",
    director: "",
    genre: "Action",
    rating: ""
}

export default function Formulario({ onAdd, onEdit, movieToEdit, onCancelEdit }) {
    const [form, setForm] = useState(initialForm)

    useEffect(() => {
        if (movieToEdit) {
            setForm({
                title: movieToEdit.title,
                year: movieToEdit.year,
                director: movieToEdit.director,
                genre: movieToEdit.genre,
                rating: movieToEdit.rating
            })
        } else {
            setForm(initialForm)
        }
    }, [movieToEdit])

    function handleChange(e) {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        })
    }

    async function handleSubmit(e) {
        e.preventDefault()

        const movie = {
            ...form,
            year: Number(form.year),
            rating: Number(form.rating)
        }

        let sucesso

        if (movieToEdit) {
            sucesso = await onEdit(movieToEdit.id, movie)
        } else {
            sucesso = await onAdd(movie)
        }

        if (sucesso) {
            setForm(initialForm)
        }
    }

    function handleCancel() {
        setForm(initialForm)

        if (onCancelEdit) {
            onCancelEdit()
        }
    }

    return (
        <form
            id="formulario"
            onSubmit={handleSubmit}
            style={{
                display: "flex",
                flexWrap: "wrap",
                gap: 10,
                marginBottom: 25
            }}
        >
            <input
                name="title"
                placeholder="Título"
                value={form.title}
                onChange={handleChange}
                required
            />

            <input
                name="year"
                type="number"
                placeholder="Ano"
                value={form.year}
                onChange={handleChange}
                min="0"
                required
            />

            <input
                name="director"
                placeholder="Realizador"
                value={form.director}
                onChange={handleChange}
                required
            />

            <select
                name="genre"
                value={form.genre}
                onChange={handleChange}
            >
                <option>Action</option>
                <option>Drama</option>
                <option>Sci-Fi</option>
                <option>Adventure</option>
                <option>Comedy</option>
                <option>Horror</option>
            </select>

            <input
                name="rating"
                type="number"
                placeholder="Classificação"
                value={form.rating}
                onChange={handleChange}
                min="0"
                max="10"
                step="0.1"
                required
            />

            <button type="submit">
                {movieToEdit ? "Guardar alterações" : "Adicionar filme"}
            </button>

            {movieToEdit && (
                <button type="button" onClick={handleCancel}>
                    Cancelar
                </button>
            )}
        </form>
    )
}

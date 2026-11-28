
import { useEffect, useState } from "react"
import Item from "@components/Item"
import Formulario from "@components/Item/Formulario"
import styles from "./home.module.css"

const API = "http://localhost:3000/api/filmes"

function Home() {
    const [movies, setMovies] = useState([])
    const [loading, setLoading] = useState(true)
    const [erro, setErro] = useState(null)
    const [movieToEdit, setMovieToEdit] = useState(null)

    useEffect(() => {
        fetch(API)
            .then(response => {
                if (!response.ok) {
                    throw new Error("Erro ao buscar filmes")
                }

                return response.json()
            })
            .then(data => setMovies(data))
            .catch(error => setErro(error.message))
            .finally(() => setLoading(false))
    }, [])

    async function handleAdd(movie) {
        try {
            const response = await fetch(API, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(movie)
            })

            const data = await response.json()

            if (!response.ok) {
                throw new Error(data.message || data.error || "Erro ao adicionar filme")
            }

            setMovies(current => [...current, data])

            alert("Filme adicionado com sucesso!")

            return true
        } catch (error) {
            alert(error.message)
            return false
        }
    }

    async function handleEdit(id, movie) {
        try {
            const response = await fetch(`${API}/${id}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(movie)
            })

            const data = await response.json()

            if (!response.ok) {
                throw new Error(data.error || "Erro ao editar filme")
            }

            setMovies(current =>
                current.map(item => item.id === id ? data : item)
            )

            setMovieToEdit(null)

            alert("Filme editado com sucesso!")

            return true
        } catch (error) {
            alert(error.message)
            return false
        }
    }

    async function handleDelete(id) {
        try {
            const response = await fetch(`${API}/${id}`, {
                method: "DELETE"
            })

            if (!response.ok) {
                throw new Error("Não foi possível eliminar o filme")
            }

            setMovies(current =>
                current.filter(movie => movie.id !== id)
            )

            if (movieToEdit?.id === id) {
                setMovieToEdit(null)
            }
        } catch (error) {
            alert(error.message)
        }
    }

    function startEdit(id) {
        const movie = movies.find(item => item.id === id)

        if (movie) {
            setMovieToEdit(movie)

            document.getElementById("formulario")?.scrollIntoView({
                behavior: "smooth"
            })
        }
    }

    if (loading) {
        return (
            <main className="container">
                <p>A carregar filmes...</p>
            </main>
        )
    }

    if (erro) {
        return (
            <main className="container">
                <p>Erro: {erro}</p>
            </main>
        )
    }

    return (
        <main className="container">
            <Formulario
                onAdd={handleAdd}
                onEdit={handleEdit}
                movieToEdit={movieToEdit}
                onCancelEdit={() => setMovieToEdit(null)}
            />

            <section className={styles.movie_list}>
                {movies.map(movie => (
                    <Item
                        key={movie.id}
                        {...movie}
                        onDelete={handleDelete}
                        onEdit={startEdit}
                    />
                ))}
            </section>

            <footer className="footer">
                {movies.length} filmes na coleção
            </footer>
        </main>
    )
}

export default Home

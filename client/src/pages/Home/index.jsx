import { useEffect, useState } from "react"
import Item from "@components/Item"

import styles from './home.module.css'

function Home() {
    const [movies, setMovies] = useState([])
    const [loading, setLoading] = useState(true)
    const [erro, setErro] = useState(null)

    useEffect(() => {
        fetch("http://192.168.1.6:3000/api/filmes")
            .then((response) => {
                if (!response.ok) {
                    throw new Error("Erro ao buscar filmes")
                }

                return response.json()
            })
            .then((data) => {
                setMovies(data)
            })
            .catch((error) => {
                setErro(error.message)
            })
            .finally(() => {
                setLoading(false)
            })
    }, [])

    if (loading) {
        return (
            <main className="container">
                <p className="mensagem">A carregar filmes...</p>
            </main>
        )
    }

    if (erro) {
        return (
            <main className="container">
                <p className="mensagem erro">Erro: {erro}</p>
            </main>
        )
    }

    return (
        <main className="container">

            <section className={styles.movie_list}>
                {movies.map((movie) => (
                    <Item key={movie.id} {...movie} />
                ))}
            </section>

            <footer className="footer">
                {movies.length} filmes na coleção
            </footer>
        </main>
    )
}

export default Home

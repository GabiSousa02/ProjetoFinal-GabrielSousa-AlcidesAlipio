import styles from './header.module.css'

export default function Header() {
    return (
        <header className={styles.header}>
            <a href='/' className={styles.logo}>
                <img src='/favicon.png' />
                <span>
                    Coleção de Filmes
                </span>
            </a>

            <nav className={styles.nav}>
                <a href='/'>
                    Inicio
                </a>

                <a href='/addMovie'>
                    Adicionar novo filme
                </a>
            </nav>
        </header>
    )
}
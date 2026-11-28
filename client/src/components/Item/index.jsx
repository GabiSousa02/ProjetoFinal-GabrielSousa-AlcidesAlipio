
import {
    CalendarDays,
    UserRound,
    Star,
    Trash2,
    Pencil
} from "lucide-react"

import movie_icon_light from "@assets/icons/movie_icon_light.svg"
import styles from "./item.module.css"

export default function Item({
    id,
    title,
    year,
    director,
    genre,
    rating,
    onDelete,
    onEdit
}) {
    return (
        <article className={styles.card}>
            <div className={styles.movie_poster}>
                <img src={movie_icon_light} alt="Ícone de filme" />
            </div>

            <div className={styles.content}>
                <h2 className={styles.title}>{title}</h2>

                <div className={styles.block}>
                    <span>
                        <CalendarDays size={14} /> {year}
                    </span>

                    <span>
                        <UserRound size={14} /> {director}
                    </span>
                </div>

                <div className={styles.block}>
                    <span className={styles.rating}>
                        <Star size={18} fill="#fbbf24" color="#fbbf24" />
                        {rating}
                    </span>

                    <span className={styles.genre}>{genre}</span>
                </div>

                <div className={styles.buttons}>
                    <button
                        type="button"
                        className={styles.edit_button}
                        onClick={() => onEdit(id)}
                    >
                        <Pencil size={15} />
                        Editar
                    </button>

                    <button
                        type="button"
                        className={styles.remove_button}
                        onClick={() => onDelete(id)}
                    >
                        <Trash2 size={15} />
                        Remover
                    </button>
                </div>
            </div>
        </article>
    )
}

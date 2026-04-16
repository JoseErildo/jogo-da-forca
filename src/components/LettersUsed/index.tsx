import styles from "./style.module.css"

import { Letter } from "../Letter"

export type LetterUsedProps = {
    value: string
    correct: boolean
}

type Props = {
    data: LetterUsedProps[]
}

export function LettersUsed({ data }: Props) {
    return (
        <div className={styles.lettersUsed}>
            <h5>Letras utilizadas</h5>

            <div>
                {data.map((letter, index) => (
                    <Letter key={index} value={letter.value} size="small" color={letter.correct ? "correct" : "wrong"} />
                ))}
            </div>
        </div>
    )
}
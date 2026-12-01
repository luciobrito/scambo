import styles from "./FotosAnuncio.module.css"

interface ImagemAnuncioProps {
    imageSrc: string
    isDesktop: boolean
}


export default function ImagemAnuncio({imageSrc, isDesktop}: ImagemAnuncioProps) {
    if(isDesktop)
        return <img className={styles.foto_desktop} src={imageSrc} alt="not fount" width={"250px"} />
    return <img className={styles.foto_mobile} src={imageSrc} alt="not fount" width={"250px"} />
    }
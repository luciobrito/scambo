import styles from "./FotosAnuncio.module.css"
import {variaveisPaleta} from "../../pallete"
interface ImagemAnuncioProps {
    imageSrc: string
    isDesktop: boolean
}


export default function ImagemAnuncio({imageSrc, isDesktop}: ImagemAnuncioProps) {
    if(isDesktop)
        return <img className={styles.foto_desktop} style={variaveisPaleta} src={imageSrc} alt="not fount" width={"250px"} />
    return <img className={styles.foto_mobile} style={variaveisPaleta} src={imageSrc} alt="not fount" width={"250px"} />
    }
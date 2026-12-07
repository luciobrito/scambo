import styles from "./FotosAnuncio.module.css"
import ImagemAnuncio from "./ImagemAnuncio";

interface FotosAnuncioProps {
    imageUrl: string[] | null;
    isDesktop: boolean
}



export default function FotosAnuncio ({imageUrl, isDesktop}: FotosAnuncioProps) {
    if(imageUrl != null){
        const imagensAnuncio = (
        <div className={styles.container}>
            {imageUrl.map((imageSrc) => (<ImagemAnuncio isDesktop={isDesktop} imageSrc={imageSrc}/>))}
        </div>
        )
        return imagensAnuncio
    }
    const imagensAnuncio = (
        <div className={styles.container}>
            
        </div>)
    
    return imagensAnuncio
}
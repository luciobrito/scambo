import  icon_avatar  from "../../assets/icon_avatar_generico.jpg";
import styles from "./IconAvatar.module.css";
import { cores } from "../../lib/pallete";


export function resetIcon () {
      const preview = document.getElementById('preview') as HTMLImageElement;
      preview.src = icon_avatar
}

export default function IconAvatar () {
    const icon = (
        <>
        <img id = "preview" src={icon_avatar} 
            className={styles.iconFotoAvatar} 
            style={{ background: cores.drySage, border: `3px dashed ${cores.palmLeaf}` }}>
        </img>
        </>
    )
    return icon
}
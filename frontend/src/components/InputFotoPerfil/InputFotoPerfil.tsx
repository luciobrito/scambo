import IconAvatar from "../IconAvatar/IconAvatar"
import { cores } from "../../lib/pallete";
import styles from "./InputFotoPerfil.module.css"

interface InputFotoPerfilProps {

}


export default function InputFotoPerfil () {
    const fotoPerfil = (
      <>
        <IconAvatar/>
          <div className={styles.btnAddFotoAvatar}
            style={{ background: cores.sandyBrown }}>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round">
              <path d="M12 5v14M5 12h14" />
            </svg>
          </div>
      </>
    )
    return fotoPerfil
}
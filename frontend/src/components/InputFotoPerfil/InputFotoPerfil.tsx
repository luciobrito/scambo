import IconAvatar, { resetIcon } from "../IconAvatar/IconAvatar"
import { cores } from "../../lib/pallete";
import styles from "./InputFotoPerfil.module.css"
import { useRef, useState, type ChangeEvent } from "react";
import iconNull from "../../assets/icon_avatar_generico.jpg"

interface InputFotoPerfilProps {

}


export default function InputFotoPerfil ({}: InputFotoPerfilProps) {
  const input = document.getElementById('imageInput') as HTMLInputElement;
  const preview = document.getElementById('preview') as HTMLImageElement;
  const inputRef = useRef<HTMLInputElement>(null);
  const [imgUploaded, setImgUploaded] = useState<boolean>(false);

  const onChangeInputImg = (event: ChangeEvent<HTMLInputElement, HTMLInputElement>) => {
    const target = event.target as HTMLInputElement;
    const file: File | undefined = target.files?.[0];
    setImgUploaded(true)
    if (file) {
      if (preview.src) {
        URL.revokeObjectURL(preview.src);
      }

      preview.src = URL.createObjectURL(file);
    }
  }
  
  const handleClear = () => {
    setImgUploaded(false)
    if (inputRef.current) {
      inputRef.current.value = '';
    }
    resetIcon()
  };

  const fotoPerfil = (
      <>
        <input id="imageInput" ref={inputRef}  type="file" accept="image" style={{display: "none"}} onChange={onChangeInputImg}/>
        <IconAvatar/>
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className={styles.btnAddFotoAvatar}
            style={{ background: cores.sandyBrown }}>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round">
              <path d="M12 5v14M5 12h14" />
            </svg>
            
          </button >
          {imgUploaded && <button 
            type="button"
            onClick={handleClear}
            className={styles.btnRemoveFotoAvatar}>
            x
          </button>}
          
      </>
    )
  return fotoPerfil
}
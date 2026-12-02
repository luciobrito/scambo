import { useState, useEffect, useRef, type ChangeEvent } from "react";
import FotosAnuncio from "../FotosAnuncio/FotosAnuncio";
import styles from "./InputImagens.module.css"
import { cores } from "../../pallete"

interface InputImagensProps {
    isDesktop: boolean
    onChangeImagemInput : (e: ChangeEvent<HTMLInputElement>) => void 
}

export default function InputImagens({isDesktop, onChangeImagemInput}: InputImagensProps)  {
  const [images, setImages] = useState([] as any);
  const [imageURLS, setImageURLs] = useState<string[] | null>([]);
  const [imgUploaded, setImgUploaded] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (images.length < 1) return;
    const newImageUrls: any = [];
    images.forEach((image:any) => newImageUrls.push(URL.createObjectURL(image)));
    setImageURLs(newImageUrls);
  }, [images]);

  function onImageChange(e: ChangeEvent<HTMLInputElement>) {
      setImages([...e.target.files!]);
      setImgUploaded(true)
      onChangeImagemInput(e)
  }

  function clearImages(){
    setImageURLs([])
    setImages([])
    setImgUploaded(false)
    if (inputRef.current) {
      inputRef.current.value = '';
    }
  }

  const botao = (
    <>  
        {!imgUploaded && 
        <button 
        className={`${styles.botao} ${styles.botaoAdicionar}`}
        type="button" 
        onClick={() => inputRef.current?.click()}>
            Adicionar Fotos
        </button>
        }
        {imgUploaded && 
        <button 
        className={`${styles.botao} ${styles.botaoCancelar }`}
        type="button" 
        onClick={clearImages}>
            Cancelar Envio
        </button>
        }
    </>

  )

  const inputImgs = (
    <>    
        <div className={isDesktop ? styles.container_desktop : styles.container_mobile} style={{background: cores.card, border: `1.5px solid ${cores.drySage}`}}>
            <input type="file" name="imagem" ref={inputRef} multiple accept="image/*" onChange={onImageChange} style={{display: "none"}}/>
            {botao}
            <FotosAnuncio isDesktop={isDesktop} imageUrl={imageURLS}/>
        </div>
    </>
    )


  return inputImgs
};


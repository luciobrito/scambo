import { useNavigate } from "react-router"
import { cores, variaveisPaleta } from "../../pallete"
import style from "./HeaderVoltarBottomBar.module.css"
import { ScamboLogo } from "../LogoScambo"
import { useIsDesktop } from "../../hooks/useIsDesktop"
import { useState, type SetStateAction } from "react"
import Modal from "../Modal/Modal"
import PopupConfirmarSaida from "../Modal/PopupConfirmarSaida"

interface HeaderVoltarProps {
}

export default function HeaderVoltarDesktop({}: HeaderVoltarProps){
    const isDesktop = useIsDesktop()
    const navigation = useNavigate()
    const [open, setOpen] = useState<boolean>(false)

    const voltar = () => { 
        setOpen(true)
    }    

    const botaoVoltar = (
        <button 
            className={`${style.botao} ${style.botaoVoltar} `} 
            style={variaveisPaleta} 
            onClick={voltar}>
                <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke={cores.dark}
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden="true"
                >       
                    <path d="M18 6 6 18M6 6l12 12" />
            </svg>
        </button>
    )
    const headerBb = (
        <>
        <header className={style.headerStyle} style={variaveisPaleta}>
            {botaoVoltar}
            <div className={style.logoScambo}>
                <ScamboLogo size={isDesktop ? 52 : 36} />
            </div>
        </header>
        <PopupConfirmarSaida open={open} setOpen={setOpen}/>
        </>
    )
    return headerBb
}
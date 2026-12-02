import { useState } from "react"
import { useIsDesktop } from "../../hooks/useIsDesktop"
import { cores, variaveisPaleta } from "../../pallete"
import { ScamboLogo } from "../LogoScambo"
import PopupConfirmarSaida from "../Modal/PopupConfirmarSaida"
import style from "./HeaderVoltarBottomBar.module.css"

interface HeaderVoltarProps {
}

export default function HeaderVoltarDesktop({}: HeaderVoltarProps){
    const isDesktop = useIsDesktop()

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
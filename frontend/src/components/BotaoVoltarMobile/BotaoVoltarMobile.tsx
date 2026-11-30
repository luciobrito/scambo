import { useNavigate } from "react-router";
import { cores, fontes } from "../../lib/pallete";
import styles from "./BtnVoltarMobile.module.css"

export default function BotaoVoltarMobile () {
    const navigate = useNavigate();
    const btnVoltar = (
        <>
            <button onClick={() => navigate("/login")}
                className={styles.btnCabecalhoMobile}
                style={{ background: cores.card, border: `1.5px solid ${cores.drySage}` }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={cores.dark} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M19 12H5M12 5l-7 7 7 7" />
                </svg>
            </button>
        </>
    )
    return btnVoltar
}
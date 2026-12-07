import FormAnuncio from "../../components/FormAnuncio/FormAnuncio";
import HeaderVoltarDesktop from "../../components/HeaderVoltarBottomBar/HeaderVoltarBottomBar";
import { ToastNotification } from "../../components/Toasts/ToastNotification";
import { useIsDesktop } from "../../hooks/useIsDesktop";
import { cores, fontes } from "../../lib/pallete";
import styles from "./NovoAnuncio.module.css";

export default function NovoAnuncio(){
    const isDesktop = useIsDesktop()
    const form = (
    <>
        <div className={styles.divPrincipal}  style={{background: cores.bg}}>
            <HeaderVoltarDesktop/>
            <main className={styles.subDiv} style={{backgroundColor: cores.bg}}>
                <h2 style={
                    { fontFamily: fontes.serif, fontWeight: 700, fontSize: isDesktop ? 32 : 26, color: cores.dark, lineHeight: 1.2, marginTop: isDesktop ? 16 : 0 }
                    }>
                    Criar Anúncio
                </h2>
                <ToastNotification/>
                <FormAnuncio isDesktop={isDesktop} isUpdate={false}/>
            </main>
        </div>
    </>)

    return form
}
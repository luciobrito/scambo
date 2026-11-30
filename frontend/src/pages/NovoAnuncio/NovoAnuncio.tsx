import FormAnuncio from "../../components/FormAnuncio/FormAnuncio";
import { ToastNotification } from "../../components/Toasts/ToastNotification";
import { fontes, cores } from "../../lib/pallete";
import styles from "./NovoAnuncio.module.css";

export default function NovoAnuncio(){
    return <div className={styles.divPrincipal} style={{backgroundColor: cores.bg}}>
        <h1 style={{color: cores.dark}}>NovoAnucnio</h1>
        <ToastNotification/>
        <FormAnuncio/>
    </div>
}
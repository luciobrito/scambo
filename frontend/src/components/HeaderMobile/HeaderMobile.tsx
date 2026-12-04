import BotaoVoltarMobile from "../BotaoVoltarMobile/BotaoVoltarMobile";
import { ScamboLogo } from "../LogoScambo";
import styles from "./HeaderMobile.module.css"


export default function HeaderMobile() {

    const header = (
        <>
            <div className={styles.divLogoMobile}>
            <BotaoVoltarMobile/>
            <ScamboLogo size={26} />
            </div>
        </>
    )

    return header
}
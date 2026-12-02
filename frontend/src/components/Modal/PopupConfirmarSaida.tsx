import { useNavigate } from "react-router";
import Modal from "./Modal";
import { variaveisPaleta } from "../../pallete";
import style from "./Modal.module.css"

interface PopupConfirmarSaidaProps {
    open: boolean
    setOpen: React.Dispatch<React.SetStateAction<boolean>>
}

export default function PopupConfirmarSaida({open, setOpen}: PopupConfirmarSaidaProps){
    const navigation = useNavigate()
    const confirmarSaida = () => {
        setOpen(false);
        navigation(-1);
    };

    const popup = (
        <Modal open={open} onClose={() => setOpen(false)}>
            <div className={style.divPopupSaida}>
                <h2 className={style.textoPopupSaida} style={variaveisPaleta}>Deseja sair?</h2>
                <p className={style.textoPopupSaida} style={variaveisPaleta}>Todos os dados serão perdidos.</p>
                <section>
                    <button 
                    className={`${style.botaoPopupSaida} ${style.botaoPopupSaida_cancelar}`} 
                    style={variaveisPaleta}
                    type="button" 
                    onClick={() => setOpen(false)}>
                    Cancelar
                    </button>
                    <button 
                    className={`${style.botaoPopupSaida} ${style.botaoPopupSaida_sair}`} 
                    style={variaveisPaleta}
                    type="button" 
                    onClick={confirmarSaida}>
                    Sair
                    </button>
                </section>
            </div>
        </Modal>
    );

    return popup;
}
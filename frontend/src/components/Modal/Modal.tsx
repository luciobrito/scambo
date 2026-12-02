import React from "react";
import style from "./Modal.module.css"
import {variaveisPaleta} from "../../pallete"
type propTypes = {
    open: boolean;
    onClose: ()=> void;
    children: React.ReactNode;
}

export default function Modal({open, onClose, children}: propTypes) {
    if (!open) return null;
        return (
            <div
            onClick={onClose}
            className={style.divPrincipalModal}
            style={variaveisPaleta}
            >
            <div
                role="dialog"
                aria-modal="true"
                onClick={(event) => event.stopPropagation()}
                className={style.divModalBackground}
                style={variaveisPaleta}
            >
                {children}
            </div>
            </div>
        );
} 


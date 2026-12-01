import Botao from "../Botao";
import { InputField } from "../InputField";
import { fontes, cores } from "../../lib/pallete";
import React, {useState, type SubmitEvent} from 'react';
import { useAnuncio } from "../../hooks/useAnuncio";
import { useUserData } from "../../hooks/useUserData";
import styles from "./FormAnuncio.module.css";
import type { Usuario } from "../../types/Usuario";
import { showAllToasts, showErrorToast } from "../Toasts/ToastNotification";
import InputImagens from "../InputImagens/InputImagens";
import ComboBox from "../ComboBox/ComboBox";

interface FormCadastroProps {
    isDesktop: boolean
    isUpdate: boolean
};

export default function FormAnuncio({isDesktop, isUpdate}: FormCadastroProps) {
    const {handleCriarAnuncio, handleInputCriarAnuncio, handleSelectCriarAnuncio, handleTextAreaInputCriarAnuncio, isLoading} = useAnuncio();
    const {relatorioUsuario} = useUserData()


    const handleOnSubmit = (event: SubmitEvent<HTMLFormElement>) => {
        event.preventDefault()
        if(isUpdate){
            console.log("Updating")
        }
        else {
            if (relatorioUsuario != undefined)
                handleCriarAnuncio(event, relatorioUsuario)
            else
                showErrorToast("ERRO")
        } 
    }

    const teste = (event: SubmitEvent<HTMLFormElement>) => {
        event.preventDefault()
        console.log("foi")
    } 
    const form = (
        <>
        <form id="formAnuncio" onSubmit={handleOnSubmit} className={isDesktop ? styles.main_grid_desktop : styles.main_grid_mobile}  >
            <div className={styles.divInputs} >
                <InputField label={"Titulo"} name="titulo" onChange={handleInputCriarAnuncio}/>
                {/* <InputField label={"Descricao"} name="descricao" onChange={handleInputCriarAnuncio}/> */}
                <label style={{ fontFamily: fontes.sans, fontSize: 11, fontWeight: 700, color: cores.palmLeaf, letterSpacing: "0.06em", textTransform: "uppercase" }}>Descricao</label>
                <textarea name="descricao" id="descricao"
                    className={styles.areaDescricao}
                    style={{
                        fontFamily: fontes.sans,
                        fontSize: 14,
                        color: cores.dark,
                        background: cores.card,
                        border: `1.5px solid ${cores.drySage}`,    
                        padding: "13px 16px",
                    }}
                    onChange={handleTextAreaInputCriarAnuncio}
                ></textarea>
                {/* <InputField label={"Imagem"} type="file"/> */}
                <InputImagens isDesktop={isDesktop}/>
                <div style={{display: "flex", gap: "1rem", alignContent: "space-evenly", alignItems: "center", alignSelf: "center"}}>
                    <ComboBox 
                        label={"estadoConservacao"} 
                        labelText={"Condição:"} 
                        id={"estadoConservacao"} 
                        name={"estadoConservacao"}
                        values={["Novo","Pouco Usado", "Usado"]}/>
                    <ComboBox 
                        label={"modalidade"} 
                        labelText={"Tipo"} 
                        id={"modalidade"} 
                        name={"modalidade"}
                        values={["Tipo1","Tipo2", "Tipo3"]}/>
                </div>
            </div>
            <div>
                <Botao 
                carregando={isLoading}  
                type="submit"  
                className={styles.botaoSalvar}
                style={{ 
                    fontFamily: fontes.sans, 
                    fontSize: 15, 
                    background: cores.sandyBrown, 
                    color: "#fff",  
                    border: "none", 
                    cursor: "pointer", 
                    boxShadow: `0 6px 20px rgba(245,166,91,0.45)` 
                    }}>
                {isUpdate? "Salvar" : "Criar"}
                </Botao>
            </div>
        </form>
        </>
    )
    
    return form;

}
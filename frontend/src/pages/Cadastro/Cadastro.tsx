import { useNavigate } from "react-router";
import FormCadastro from "../../components/FormCadastro/FormCadastro";
import HeaderMobile from "../../components/HeaderMobile/HeaderMobile";
import { ScamboLogo } from "../../components/LogoScambo";
import { ToastNotification } from "../../components/Toasts/ToastNotification";
import { useIsDesktop } from "../../hooks/useIsDesktop";
import { cores, fontes } from "../../lib/pallete";
import styles from "./Cadastro.module.css";

export default function Cadastro(){
  const navigate = useNavigate();
  const isDesktop = useIsDesktop();
  const tela = (
    <div className={styles.divPrincipal} style={{background: cores.bg}}>
      {/* Cabeçalho + btn voltar BtnVoltar */}
      {!isDesktop && (
        <HeaderMobile/>
      )}

      {/*Texto criar conta*/} 
      <div>
        {isDesktop && <ScamboLogo size={36} />}
        <h2 style={
          { fontFamily: fontes.serif, fontWeight: 700, fontSize: isDesktop ? 28 : 26, color: cores.dark, lineHeight: 1.2, marginTop: isDesktop ? 16 : 0 }
          }>
          Criar sua conta
        </h2>
        <p style={{ fontFamily: fontes.sans, fontSize: 13, color: cores.palmLeaf, marginTop: 4 }}>
          Junte-se à comunidade Scambo
        </p>
      </div>

      <ToastNotification/> 
      <FormCadastro isDesktop={isDesktop}></FormCadastro>
      {!isDesktop && (
                <p className="text-center" style={{fontFamily: fontes.sans, fontSize: 13, color: cores.palmLeaf }}>
                Já tem conta?{" "}
                <button onClick={() => navigate("/login")}
                    style={{ color: cores.sageGreen, fontWeight: 700, background: "none", border: "none", cursor: "pointer" }}>
                    Entrar
                </button>
                </p>
            )}
    </div>
    );
    return tela;
}

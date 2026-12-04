
import { useNavigate } from "react-router";
import "./Login.css";
import PainelDesktop from "./PainelDesktop";
import MobileHero from "./MobileHero";
import Input from "../../components/Input/Input";
import { IconeCadeado, IconeEmail } from "../../components/Icones/IconesInput";
import { useAuth } from "../../hooks/useAuth";
import Botao from "../../components/Botao";
import  {ToastNotification}  from "../../components/Toasts/ToastNotification";
import { useIsDesktop } from "../../hooks/useIsDesktop";
import { showAllToasts } from "../../components/Toasts/ToastNotification";

export default function LoginScreen() {
  const navigate = useNavigate();
  const {handleInput, handleLogin, error, isLoading} = useAuth();
  const isDesktop = useIsDesktop();

  const logo = (
    <>
      { isDesktop && <div className="logo-desktop">Scambo</div> }
      { !isDesktop && <div className="logo-mobile">Scambo</div> }
    </>
  )

  const titulo = (
    <>
    {isDesktop &&  <h2 className="login-title-desktop">Bem-vindo de volta</h2>}
    {isDesktop && <p className="login-subtitle-desktop">Acesse sua conta para continuar</p>}
    {!isDesktop &&  <h2 className="login-title-mobile">Bem-vindo de volta</h2>}
    {!isDesktop && <p className="login-subtitle-mobile">Acesse sua conta para continuar</p>}
    </>
  )

  const botaoEsqueciSenha = (
    <>
      {isDesktop && 
        <div className="forgot-password-desktop">
          <button type="button" className="forgot-password-button-desktop">
            Esqueci minha senha
          </button>
        </div>
      }
      {!isDesktop && 
        <div className="forgot-password-mobile">
          <button type="button" className="forgot-password-button-mobile">
            Esqueci minha senha
          </button>
        </div>}
    </>
  )

  return (
    <div className="login-page">
      {/* Auth layout container */}
      <div className="auth-layout">
        {isDesktop && <PainelDesktop/>}
        {/* Right panel – contains mobile hero and form */}
        <div className="right-panel">
        <MobileHero/>

          {/* Form – shared between desktop and mobile */}
          <div className="login-form">
            <ToastNotification/>        
            <div className="title-block">
              {/* Placeholder for Scambo logo – desktop size (visible on mobile as part of form) */}
              {logo}
              {titulo}
            </div>
            <Input titulo="E-mail" name="email" icone={<IconeEmail/>} placeholder="seu@email.com"  onChange={handleInput}/>
            <Input type="password" titulo="Senha" name="senha" icone={<IconeCadeado/>} placeholder="Digite sua senha"  onChange={handleInput}/>

            {/* Forgot password */}
            {botaoEsqueciSenha}
            <Botao
              type="button"
              className="btn-primary"
              onClick={handleLogin}
              carregando={isLoading}
            >
              Entrar
            </Botao>
            <p>
              {error }
            </p>
            {/* Register prompt */}
            <p className="register">
              Não tem conta?{' '}
              <button type="button" onClick={() => navigate("/cadastro")}>Cadastre-se</button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

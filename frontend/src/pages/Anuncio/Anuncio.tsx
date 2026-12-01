
import { useAnuncio } from "../../hooks/useAnuncio"
import FotosAnuncio from "../../components/FotosAnuncio/FotosAnuncio";
import style from "./Anuncio.module.css";
import { cores, fontes, variaveisPaleta} from "../../pallete";
import { useIsDesktop } from "../../hooks/useIsDesktop";
import { ScamboLogo } from "../../components/LogoScambo";
import { useNavigate } from "react-router";
import HeaderVoltarDesktop from "../../components/HeaderVoltarBottomBar/HeaderVoltarBottomBar";

export default function Anuncio(id: number) {
    const {handleGetAnuncio} = useAnuncio();
    const anuncio = (handleGetAnuncio(1));
    const isDesktop = useIsDesktop()
    const imagensUrls = ["/src/assets/icon_avatar_generico.jpg", "/src/assets/hero.png","/src/assets/icon_avatar_generico.jpg", "/src/assets/hero.png","/src/assets/icon_avatar_generico.jpg", "/src/assets/hero.png"];


    
    const abrirChat = () => {
        
    }
    
    const botaoInteresse = (
        <div style={{display: "flex",alignSelf: "center", justifyContent: "center", height: "150px"}}>
            <button 
            className={`${style.botao} ${style.botaoInteressado}`} 
            style={variaveisPaleta}
            onClick={abrirChat}
            >Tenho Interesse!</button>
        </div>
    )

    const infoHeader = (
        <>
            <div className={`${style.containerInfo} ${style.containerInfo_header} `} style={variaveisPaleta}>
                <h3 className={`${style.lblTitulo} ${style.lblTextos}`} style={variaveisPaleta}>{anuncio?.titulo}</h3>
                <p className={style.lblTextos} style={variaveisPaleta}>{anuncio?.modalidade}</p>
                <p className={style.lblTextos} style={variaveisPaleta} >Publicado em: {anuncio?.dataPublicacao.toLocaleDateString()}</p>
            </div>
        </>
    )

    const infoBody = (
        <>
            <div className={`${style.containerInfo}  ${style.containerInfo_desc}`} style={variaveisPaleta}>
                <label className={`${style.lblDescricao} ${style.lblTextos}`} style={variaveisPaleta} htmlFor="descricao">Descrição</label>
                <p className={style.lblTextos} style={variaveisPaleta} id="descricao">Teste</p>
            </div>
        </>
    )


    const pagina = (
        <div className={style.pagina}>
        <HeaderVoltarDesktop/>
        <main className={`${style.mainStyle} ${isDesktop? style.mainDesktop : style.mainMobile}`}>
                <div 
                className={`${style.containerImagens}  ${isDesktop ? style.containerImagens_desktop : style.containerImagens_mobile}`}
                style={variaveisPaleta}>
                    <FotosAnuncio imageUrl={imagensUrls} isDesktop={false}/>
                    {isDesktop && botaoInteresse}
                </div>   
                <div className={style.colunaInfo}>
                    {infoHeader}
                    {infoBody}  
                    {!isDesktop && botaoInteresse}
                </div>   
                
                
        </main>
        </div>
    )
    
    return pagina
}
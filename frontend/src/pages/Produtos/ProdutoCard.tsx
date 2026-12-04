import { useState } from "react";
import { tempoDesde } from "../../services/anuncios";
import { IconeImagem  } from "./IconesProdutos";
import styles from "./Produtos.module.css";
import type { Anuncio } from "../../types/Anuncio";

interface ProdutoCardProps {
    escolhido: boolean,
    onAlternar: () => void,
    anuncio : Anuncio
}

export default function ProdutoCard({ escolhido, onAlternar, anuncio }: ProdutoCardProps) {
    const [imagemFalhou, setImagemFalhou] = useState(false);
    const tempo = anuncio.dataPublicacao ? tempoDesde(new Date(anuncio.dataPublicacao)) : undefined;
    const urlImagemAnuncio = `${import.meta.env.VITE_API_URL}api/imagens/${anuncio.urlImagem}` 
    return (
        <article className={`${styles.card} ${escolhido ? styles.cardEscolhido : ""}`}>
            <div className={styles.cardMidia}>
                {anuncio.urlImagem && !imagemFalhou
                    ? <img src={urlImagemAnuncio} alt={anuncio.titulo} loading="lazy" onError={() => setImagemFalhou(true)} />
                    : <div className={styles.semImagem}><IconeImagem /></div>}
                <div className={styles.cardGradiente} />
                <span className={styles.cardTag}>{anuncio.modalidade}</span>
                {tempo && <span className={styles.cardTempoImagem}>{tempo}</span>}
            </div>

            <div className={styles.cardCorpo}>
                <div>
                    <div className={styles.cardTituloLinha}>
                        <h2 className={styles.cardTitulo}>{anuncio.titulo}</h2>
                        {tempo && <span className={styles.cardTempo}>{tempo}</span>}
                    </div>
                    {anuncio.descricao && <p className={styles.cardDescricao}>{anuncio.descricao}</p>}
                </div>

                <div className={styles.cardRodape}>
                    {anuncio.anunciante
                        ? <div className={styles.doador}>
                            <div className={styles.avatar} aria-hidden="true">{anuncio.anunciante.nome[0].toUpperCase()}</div>
                            <span>{anuncio.anunciante.nome}</span>
                        </div>
                        : <span />}
                    <button type="button" onClick={onAlternar} aria-pressed={escolhido}
                        className={`${styles.botaoScambo} ${escolhido ? styles.botaoScamboAtivo : ""}`}>
                        {escolhido ? "✓ Scambo" : "Scambo"}
                    </button>
                </div>
            </div>
        </article>
    );
}

import { useEffect, useState } from "react";
import type { Anuncio } from "../types/Anuncio";
import axios from "axios";

type Estado = "carregando"| "erro" | "sucesso";
type EstadoRequisicao = {mensagem:string, status:"erro"} | {mensagem:string, status:"sucesso"} | {status:"carregando"}
export function useAnuncios(){
    const [anuncios, setAnuncios] = useState<Anuncio[]>([])
    const [estado, setEstado] = useState<Estado>();
    const [requisicao, setRequisicao]= useState<string>("")
    const [estadoRequisicao, setEstadoRequisicao] = useState<EstadoRequisicao | null>(null);
    useEffect(()=>{buscarAnuncios()}, [requisicao])
    const buscarAnuncios = async () => {
        try{
            setEstado("carregando")
            const response = await axios.get("/api/anuncio")
            setAnuncios(response.data)
            setEstado("sucesso")
        }
        catch(e){
            setEstado("erro")
        }
        
    }
    function recarregar(){
        setRequisicao(requisicao + ".")
    }
    const criarNovoChat = async (idAnuncio : number) => {
        try{
            setEstadoRequisicao({status:"carregando"})
            await axios.post("/api/chat/novo", {"idAnuncio": idAnuncio})   
            setEstadoRequisicao({status:"sucesso", mensagem:"Chat criado com sucesso!"})
            
        }
        catch(error){
            if(axios.isAxiosError(error))
                setEstadoRequisicao({status:"erro", mensagem:error.response?.data.message})
        }
        
    }
    const limparEstadoRequisicao = () => {setEstadoRequisicao(null)}
    return {anuncios, estado,recarregar, criarNovoChat, estadoRequisicao, limparEstadoRequisicao}

}
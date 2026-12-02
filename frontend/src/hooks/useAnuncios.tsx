import { useEffect, useState, type ChangeEvent, type SubmitEvent } from "react";
import type { Anuncio } from "../types/Anuncio";
import axios from "axios";

type Estado = "carregando"| "erro" | "sucesso";
type EstadoRequisicao = {mensagem:string, status:"erro"} | {mensagem:string, status:"sucesso"} | {status:"carregando"}
interface NovoAnuncioDTO{
    titulo : string,
    descricao : string,
    estadoConservacao : string,
    modalidade : string,
    imagem : File | null
}

export function useAnuncios(){
    const [anuncios, setAnuncios] = useState<Anuncio[]>([])
    const [estado, setEstado] = useState<Estado>();
    const [requisicao, setRequisicao]= useState<string>("")
    const [estadoRequisicao, setEstadoRequisicao] = useState<EstadoRequisicao | null>(null);
    const [novoAnuncio, setNovoAnuncio] = useState<NovoAnuncioDTO>({descricao:"",estadoConservacao:"",modalidade:"",titulo:"",imagem: null})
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
    const handleAnuncioForm = async (e : SubmitEvent<HTMLFormElement>) =>{
        e.preventDefault()
        
        try {
            const formData = new FormData();
            formData.append("Titulo",novoAnuncio!.titulo)
            formData.append("Descricao", novoAnuncio!.descricao)
            formData.append("Modalidade", novoAnuncio!.modalidade)
            formData.append("EstadoConservacao", novoAnuncio!.estadoConservacao)
            formData.append("Imagem", novoAnuncio!.imagem!)
            setEstadoRequisicao({"status":"carregando"})
            await axios.post("api/anuncio", formData, {
                headers: {
                    'Content-Type': 'multipart/form-data'
                }});
            clearInputFields(e)
            setEstadoRequisicao({"status":"sucesso", "mensagem":"Anuncio criado com sucesso!"})
        }
        catch (error){
            if(axios.isAxiosError(error))
                setEstadoRequisicao({status:"erro", mensagem:error.response?.data.message})
        }
    }
    const clearInputFields = (e : SubmitEvent<HTMLFormElement>) =>{
        const inputs = e.target.getElementsByTagName('input')
        for(var i = 0; i < inputs.length; i++)
        {
            inputs[i].value = ""
        }
        e.target.getElementsByTagName('textarea')[0].value = ""

    }
    const handleFormInput = (e: ChangeEvent<HTMLInputElement>) =>{
        const { name, value, files } = e.target;
        if(files != null) setNovoAnuncio((dadosMantidos) => ({ ...dadosMantidos, [name]: files[0] }))
        else setNovoAnuncio((dadosMantidos) => ({ ...dadosMantidos, [name]: value }))
    }
    const handleSelect = (e : ChangeEvent<HTMLSelectElement>)=>{
        const { name, value} = e.target
        console.log(value)
        setNovoAnuncio((dadosMantidos) => ({ ...dadosMantidos, [name]: value }))
    }
    const handleTextArea = (e : ChangeEvent<HTMLTextAreaElement>)=>{
        const { name, value} = e.target
        console.log(novoAnuncio)
        setNovoAnuncio((dadosMantidos) => ({ ...dadosMantidos, [name]: value }))
    }
    const limparEstadoRequisicao = () => {setEstadoRequisicao(null)}
    const isCarregando : boolean = estadoRequisicao?.status == "carregando";
    return {anuncios, estado,recarregar, criarNovoChat, estadoRequisicao, limparEstadoRequisicao, handleAnuncioForm, handleFormInput, handleSelect, handleTextArea, isCarregando}

}
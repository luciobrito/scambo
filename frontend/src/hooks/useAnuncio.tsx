import axios from 'axios';
import {  useEffect, useState, type ChangeEvent, type SubmitEvent } from 'react';
import type { Usuario } from "../types/Usuario";
import { showErrorToast, showSuccessToast } from '../components/Toasts/ToastNotification';

interface IAnuncio {
    id?: number,
    anuncianteId?: number,
    titulo?: string,
    descricao?: string,
    estadoConservacao?: string,
    modalidade?: string,
    dataPublicacao?: Date,
    status?: string,
}

export function useAnuncio() {
    const [anuncioData, setAnuncioData] = useState<IAnuncio>()
    const [isLoading, setIsLoading] = useState(false)

    const handleCriarAnuncio = async (e : SubmitEvent<HTMLFormElement>, usuario: Usuario) => {
        e.preventDefault()
        const formData = new FormData(e.currentTarget);
        if(anuncioData?.titulo == '' || anuncioData?.descricao == '' || anuncioData?.estadoConservacao == '' || anuncioData?.modalidade == ''){
            showErrorToast("Campos obrigatórios vazios!")
            return
        }
        setAnuncioData({
            // titulo: anuncioData.titulo,
            // descricao: anuncioData.descricao,
            // estadoConservacao: anuncioData.estadoConservacao,
            // modalidade: anuncioData.modalidade,
            dataPublicacao: new Date(),
            status: "aberto",
            anuncianteId: usuario.id,
        })
        try {
            setIsLoading(true)
            // if(anuncioData?.dataPublicacao == null){
            //     setAnuncioData({
            //             dataPublicacao: new Date(),
            //             status: "aberto",
            //             anuncianteId: usuario.id,
            //         })
            // }
            const request = await axios.post(import.meta.env.VITE_API_URL + "api/anuncio", anuncioData)
            showSuccessToast(request.statusText)
        }
        catch (error) {
            if(axios.isAxiosError(error)) {
                console.log(error.code)
                console.log(error.status)
            }
            showErrorToast(error)
        }
        finally {
            setIsLoading(false)
        }
    }

    const handleInputCriarAnuncio = (e: ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setAnuncioData((dadosMantidos) => ({ ...dadosMantidos, [name]: value }))
    }
    const handleTextAreaInputCriarAnuncio = (e: ChangeEvent<HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setAnuncioData((dadosMantidos) => ({ ...dadosMantidos, [name]: value}))
        console.log(name)
        console.log(value)
    }
    const handleSelectCriarAnuncio = (e: ChangeEvent<HTMLSelectElement>) => {
        console.log("Teste")
        const { name, value } = e.target;
        setAnuncioData((dadosMantidos) => ({ ...dadosMantidos, [name]: value }))
    }
    
    const handleGetAnuncio = (id: number) => {
        
        useEffect(() => {
            setAnuncioData({
            id: id,
            titulo: "formData.get('titulo') as string",
            descricao: "formData.get('descricao') as string",
            estadoConservacao: "formData.get('estadoConservacao') as string",
            modalidade: "formData.get('modalidade') as string",
            dataPublicacao: new Date(),
            status: "aberto",
            anuncianteId: 123,
        })
        }, []);
        return anuncioData
    }

    return {handleCriarAnuncio, handleInputCriarAnuncio, handleSelectCriarAnuncio, handleTextAreaInputCriarAnuncio, handleGetAnuncio, isLoading}
}


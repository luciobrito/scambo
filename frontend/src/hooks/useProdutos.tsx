
import { useEffect, useState } from "react";
import {  type Produto } from "../services/anuncios";

type EstadoProdutos =
    | { status: 'carregando' }
    | { status: 'sucesso', produtos: Produto[] }
    | { status: 'erro', mensagem: string };

export default function useProdutos() {
    const [estado, setEstado] = useState<EstadoProdutos>({ status: 'carregando' });
    const [tentativa, setTentativa] = useState(0);

    useEffect(() => {
        const controller = new AbortController();

        return () => controller.abort();
    }, [tentativa]);

    function recarregar() {
        setEstado({ status: 'carregando' });
        setTentativa(t => t + 1);
    }

    return { estado, recarregar };
}

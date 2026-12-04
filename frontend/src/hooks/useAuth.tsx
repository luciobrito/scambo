import axios from "axios"
import { useEffect, useState, type ChangeEvent, type SubmitEvent } from "react"
import { checkAuth } from "../utils/isAuth"
import { useNavigate } from "react-router"
import { showAllToasts, showErrorToast } from "../components/Toasts/ToastNotification"

interface ILoginData {
    email: string,
    senha: string,
}
interface ICadastroData {
    email: string,
    nome : string,
    senha : string,
    confirmaSenha : string
}

export function useAuth() {
    const [loginData, setLoginData] = useState<ILoginData>({ email: "", senha: ""})
    const [cadastroData, setCadastroData] = useState<ICadastroData>({email:"",senha:"",confirmaSenha:"",nome:""})
    const [token, setToken] = useState()
    const [error, setError] = useState<string | null>()
    const [isAuth, setIsAuth] = useState<boolean>(false)
    const [isLoading, setIsLoading] = useState(false)
    
    const navigate = useNavigate()
    
    useEffect(() => {
        setIsAuth(checkAuth())
    }, [])
    useEffect(() => {
        if (token != null) {
            localStorage.setItem("token", token)
            setIsAuth(checkAuth())
            navigate(0)
        }
    }, [token])
    const handleInput = (e: ChangeEvent<HTMLInputElement>) => {

        const { name, value } = e.target;
        setLoginData((dadosMantidos) => ({ ...dadosMantidos, [name]: value.trim() }))
    }
    const handleLogin = async () => {
        let errorMsg
        if(loginData.email == '' || loginData.senha == ''){
            showErrorToast("Campos obrigatórios vazios!")
            return
        }
        setError(null)
        try {
            setIsLoading(true)
            const request = await axios.post(import.meta.env.VITE_API_URL + "api/auth/login", loginData)
            setToken(request.data.token)
        }
        catch (error ) {
            if(axios.isAxiosError(error))
                if(error.status == 401)
                    errorMsg = "Email e/ou senha incorretos."
                else errorMsg = "Não foi possível efetuar login."
            showErrorToast(errorMsg)
            // setError(errorMsg)
        }
        finally{
            setIsLoading(false)
        }
    }
    const logout = () => {
        localStorage.removeItem("token")
        setIsAuth(false)
        navigate(0)
    }
    const handleCadastroInput = (e: ChangeEvent<HTMLInputElement>) =>{
        const { name, value } = e.target;
        setCadastroData((dadosMantidos) => ({ ...dadosMantidos, [name]: value }))
    }
    const handleCadastro = async(e : SubmitEvent<HTMLFormElement>) =>{
        let errorMsg
        e.preventDefault()
        if(cadastroData.nome == '' || cadastroData.email == '' || cadastroData.senha == '' || cadastroData.confirmaSenha == ''){
            console.log(cadastroData)
            showErrorToast("Campos obrigatórios vazios!")
            return
        }
        if(cadastroData.senha != cadastroData.confirmaSenha){
            showErrorToast("Senhas não batem!")
            return
        }
        if(cadastroData.senha.length < 6){
            showErrorToast("Senha muito curta!")
            return
        }
        setError(null)
        try {
            setIsLoading(true)
            const request = await axios.post(import.meta.env.VITE_API_URL + "api/auth/cadastro", cadastroData)
            setToken(request.data.token)
        }
        catch (error ) {
            if(axios.isAxiosError(error)){
                console.log(error.response?.data.message)
                if(error.status == 401)
                    errorMsg = "Email ou senha incorretos."
                else errorMsg = error.response?.data.message
                showErrorToast(errorMsg)
                // setError(errorMsg)
                }
            else {
                showErrorToast(error)
            }
            }
        finally{
            setIsLoading(false)
        }
    }
    return { handleLogin, handleCadastro, handleInput, handleCadastroInput, isAuth, logout, error, isLoading }

}
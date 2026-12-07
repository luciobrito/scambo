
import { ToastContainer, toast } from "react-toastify";


export function showAllToasts() {
    toast("normal", {});
    toast.error("erro", {});
    toast.success("sucesso", {});
}

export function showErrorToast(mensagem: unknown) {
    toast.error(mensagem as string, {})
}

export function showSuccessToast(mensagem: string) {
    toast.success(mensagem, {});
}

export const ToastNotification = () => {
  return <>
    <ToastContainer
    theme="light"/>
  </>
}
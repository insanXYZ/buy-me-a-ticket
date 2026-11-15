import { toast } from "./ui/toast"

export const ToastSuccess = (description: string) => {
  toast.add({
    type: "success",
    description
  })
}

export const ToastError = (description: string) => {
  toast.add({
    type: "error",
    description
  })
}

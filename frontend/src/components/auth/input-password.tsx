import { useState } from "react"
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from "../ui/input-group"
import { cn } from "cn"
import { Eye, EyeOff } from "lucide-react"
import { ControllerFieldState, ControllerRenderProps } from "react-hook-form"

export default function InputPassword({ field, fieldClass, fieldState }: { field: ControllerRenderProps<any>, fieldClass: string, fieldState: ControllerFieldState }) {

  const [showPassword, setShowPassword] = useState(false)
  return (
    <InputGroup className={cn(fieldClass, "px-0")}>
      <InputGroupInput {...field} id="password" placeholder="***" type={showPassword ? "text" : "password"} aria-invalid={fieldState.invalid} autoComplete="off" />
      <InputGroupAddon align="inline-end">
        <InputGroupButton
          aria-label="Copy"
          size="icon-xs"
          onClick={() => {
            setShowPassword(!showPassword)
          }}
        >
          {showPassword ? <EyeOff /> : <Eye />}
        </InputGroupButton>
      </InputGroupAddon>
    </InputGroup>
  )
}

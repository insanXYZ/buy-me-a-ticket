"use client";

import Link from "next/link";
import { Controller, useForm } from "react-hook-form";
import { REGISTER_ROLE, RegisterRequestInfer, RegisterRequestSchema } from "@/dto/auth-request";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@apollo/client/react";
import { REGISTER_REQUEST_GRAPH, RegisterResponse } from "@/dto/auth-request-graph";
import { Field, FieldContent, FieldDescription, FieldError, FieldLabel, FieldTitle } from "./ui/field";
import { Input } from "./ui/input";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";
import ButtonAuth from "./auth/button-auth";
import InputPassword from "./auth/input-password";
import { useEffect } from "react";
import { ToastError, ToastSuccess } from "./toast";
import { redirect } from "next/navigation";


export function RegisterForm() {


  const [register, { data, loading, error }] = useMutation(REGISTER_REQUEST_GRAPH)

  const form = useForm<RegisterRequestInfer>({
    resolver: zodResolver(RegisterRequestSchema),
    defaultValues: {
      email: "",
      name: "",
      password: "",
      role: REGISTER_ROLE.User
    }
  })

  const onSubmit = (data: RegisterRequestInfer) => {
    register({
      variables: {
        input: data
      }
    })
  }


  useEffect(() => {
    if (data != undefined && loading == false) {
      const registerResponse = data as RegisterResponse
      const isSuccess = registerResponse.register.success
      const message = registerResponse.register.message

      if (isSuccess) {
        ToastSuccess(message)
        redirect("/login")
      } else {
        ToastError(message)
      }

    }
  }, [data, loading, error])


  const fieldClass =
    "h-11 w-full rounded-xl border border-input bg-background px-4 text-sm outline-none transition-colors placeholder:text-muted-foreground focus-visible:border-orange-600 focus-visible:ring-2 focus-visible:ring-orange-600/20";

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} noValidate>
      <div className="space-y-4">

        <Controller
          name="name"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="name" className="mb-1.5 block text-sm font-medium">
                Nama Lengkap
              </FieldLabel>
              <Input
                {...field}
                id="name"
                aria-invalid={fieldState.invalid}
                placeholder="someone"
                autoComplete="off"
                type="text"
                className={fieldClass}
              />
              {fieldState.invalid && (
                <FieldError className="mt-1.5 text-xs text-red-600" errors={[fieldState.error]} />
              )}
            </Field>
          )}
        />


        <Controller
          name="email"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="email" className="mb-1.5 block text-sm font-medium">
                Email
              </FieldLabel>
              <Input
                {...field}
                id="name"
                aria-invalid={fieldState.invalid}
                placeholder="person@gmail.com"
                autoComplete="off"
                className={fieldClass}
                type="text"
              />
              {fieldState.invalid && (
                <FieldError className="mt-1.5 text-xs text-red-600" errors={[fieldState.error]} />
              )}
            </Field>
          )}
        />

        <Controller
          name="role"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="email" className="mb-1.5 block text-sm font-medium">
                Jenis Akun
              </FieldLabel>
              <RadioGroup {...field} defaultValue="User" className="max-w-sm">
                <FieldLabel htmlFor="member">
                  <Field orientation="horizontal">
                    <FieldContent>
                      <FieldTitle>Member</FieldTitle>
                      <FieldDescription>
                        Eksplor dan beli tiket.
                      </FieldDescription>
                    </FieldContent>
                    <RadioGroupItem value="User" id="member" />
                  </Field>
                </FieldLabel>
                <FieldLabel htmlFor="eo">
                  <Field orientation="horizontal">
                    <FieldContent>
                      <FieldTitle>Event Organizer</FieldTitle>
                      <FieldDescription>Atur penjualan tiket.</FieldDescription>
                    </FieldContent>
                    <RadioGroupItem value="EventOrganizer" id="eo" />
                  </Field>
                </FieldLabel>
              </RadioGroup>
              {fieldState.invalid && (
                <FieldError className="mt-1.5 text-xs text-red-600" errors={[fieldState.error]} />
              )}
            </Field>
          )}
        />


        <Controller
          name="password"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="password" className="mb-1.5 block text-sm font-medium">
                Password
              </FieldLabel>
              <InputPassword fieldState={fieldState} fieldClass={fieldClass} field={field} />

              {fieldState.invalid && (
                <FieldError className="mt-1.5 text-xs text-red-600" errors={[fieldState.error]} />
              )}
            </Field>
          )}
        />


        <ButtonAuth loading={loading}>Daftar Akun</ButtonAuth>

        <p className="mt-4 text-center text-sm text-muted-foreground">
          Sudah punya akun?{" "}
          <Link
            href="/login"
            className="font-semibold text-orange-700 underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600"
          >
            Masuk di sini
          </Link>
        </p>

      </div>
    </form >
  );
}

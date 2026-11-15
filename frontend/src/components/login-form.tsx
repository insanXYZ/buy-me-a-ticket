"use client";

import Link from "next/link";
import { Controller, useForm } from "react-hook-form";
import { LoginRequestInfer, LoginRequestSchema, LoginResponse } from "@/dto/auth-request";
import { zodResolver } from "@hookform/resolvers/zod";
import { Field, FieldError, FieldLabel } from "./ui/field";
import { Input } from "./ui/input";
import { useMutation } from "@apollo/client/react";
import { LOGIN_REQUEST_GRAPH } from "@/dto/auth-request-graph";
import { useEffect } from "react";
import ButtonAuth from "./auth/button-auth";
import InputPassword from "./auth/input-password";
import { ToastError, ToastSuccess } from "./toast";
import { redirect } from "next/navigation";


export function LoginForm() {

  const [login, { data, loading, error }] = useMutation(LOGIN_REQUEST_GRAPH)

  const form = useForm<LoginRequestInfer>({
    resolver: zodResolver(LoginRequestSchema),
    defaultValues: {
      email: "",
      password: ""
    }
  })

  const onSubmit = (data: LoginRequestInfer) => {
    login({
      variables: {
        input: data
      }
    })
  }

  useEffect(() => {
    if (data != undefined && loading == false) {
      const loginResponse = data as LoginResponse
      const isSuccess = loginResponse.login.success
      const message = loginResponse.login.message

      if (isSuccess) {
        ToastSuccess(message)
        redirect("/")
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
          name="email"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="email" className="mb-1.5 block text-sm font-medium">
                Email
              </FieldLabel>
              <Input
                {...field}
                id="email"
                aria-invalid={fieldState.invalid}
                placeholder="person@gmail.com"
                autoComplete="off"
                className={fieldClass}
              />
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
      </div>
      <ButtonAuth loading={loading}>Masuk</ButtonAuth>

      <p className="mt-4 text-center text-sm text-muted-foreground">
        Belum punya akun?{" "}
        <Link
          href="/register"
          className="font-semibold text-orange-700 underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600"
        >
          Daftar di sini
        </Link>
      </p>
    </form>
  );
}

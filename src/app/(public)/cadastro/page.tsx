'use client'

import { Button } from "@/components/ui/button"
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import {
  Card,
  CardHeader,
  CardTitle,
  CardAction,
  CardDescription,
  CardContent,
} from "@/components/ui/card"
import Link from "next/link"

export default function Cadastro (){
   return(
    <div className="min-h-screen w-full flex items-center justify-center p-4 bg-stone-50/50">
        
      <Card className="w-full max-w-[500px]">
        <CardHeader>
          <CardTitle><h1>Cadastro de usuario</h1></CardTitle>
          <CardDescription>faça seu cadastro de usuario em nosso site</CardDescription>
          <CardAction></CardAction>
        </CardHeader>
        <CardContent>
        <FieldGroup>
      
      <Field>
        <FieldLabel htmlFor="fieldgroup-email">Email</FieldLabel>
        <Input
          id="fieldgroup-email"
          type="email"
          placeholder="name@example.com"
          required
        />
        <Field>
        <FieldLabel htmlFor="fieldgroup-nome">Nome de usuario</FieldLabel>
        <Input 
        id="fieldgroup-nome" 
        type="text"
        placeholder="Joao Pedro" 
        required/>
         
      </Field>
        <Field>
        <FieldLabel htmlFor="fieldgroup-senha">Senha</FieldLabel>
        <Input 
        id="fieldgroup-senha" 
        placeholder="1234..." 
        required 
        />
      </Field>
        <FieldDescription>
          We&apos;ll send updates to this address.
        </FieldDescription>
      </Field>
      <Field orientation="horizontal">
        <Button type="submit"> <Link href="/">login</Link></Button>
      </Field>
      </FieldGroup>
        </CardContent>
      </Card>
      
    </div>
  )
}



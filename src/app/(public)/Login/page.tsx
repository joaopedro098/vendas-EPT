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
import { UserPlus } from 'lucide-react'
import Link from "next/link"

export default function login (){
   return(
    <div className="min-h-screen w-full flex items-center justify-center p-4 bg-stone-50/50">
      <Card className="w-full max-w-[500px]">
        <CardHeader>
          <CardTitle><h1>Login</h1></CardTitle>
          <CardDescription>se não tiver um usuario aperte em cadastro</CardDescription>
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
        <Button variant="outline">
          <Link href="/cadastro" className="flex items-center gap-2">
           <UserPlus/>Cadastrar
          </Link>
        </Button>
        <Button type="submit"> <Link href="/">login</Link></Button>
      </Field>
    </FieldGroup>
          
        </CardContent>
        
      </Card>
    </div>
  )
}

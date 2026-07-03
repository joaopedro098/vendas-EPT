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
import { PackagePlus } from 'lucide-react'
import Link from "next/link"



 export default function getProduct (){
   
    return(
        <div className="min-h-screen w-full flex items-center justify-center p-4 bg-stone-50/50">
          <Card className="w-full max-w-[500px]">
            <CardHeader>
              <CardTitle><h1>cadastro de produtos</h1></CardTitle>
              <CardDescription>preencha todos os campos adequadamente</CardDescription>
              <CardAction></CardAction>
            </CardHeader>
            <CardContent>
            <FieldGroup>
           <Field>
             <FieldLabel htmlFor="fieldgroup-nomeDoProduto">Nome do produto</FieldLabel>
             <Input
              id="fieldgroup-nomeDoProduto"
              type="text"
              placeholder="cadeira"
              required
            />
            <Field>
             <FieldLabel htmlFor="fieldgroup-descrição">Descrição do produto</FieldLabel>
             <Input 
             id="fieldgroup-descrição"
             placeholder="é um produto de madeira usado para sentar" 
             required
             />
          </Field>
          <Field>
             <FieldLabel htmlFor="fieldgroup-valor">Valor do produto</FieldLabel>
             <Input 
             id="fieldgroup-valor"
             placeholder="é um produto de madeira usado para sentar" 
             required
             />
          </Field>
          <Field>
            <FieldLabel htmlFor="fieldgroup-especificação"> especificação do produto </FieldLabel>
            <Input
              id="fieldgroup-especificação"
              placeholder=" estoque, marca, duração da garantia, etc..."/>
          </Field>

          <Field>
            <FieldLabel htmlFor="fieldgroup-imagem"> imagem do produto</FieldLabel>
            <Input
             className="cursor-pointer"
              id="fieldgroup-imagem"
              type="file"
              />
          </Field>
            <FieldDescription>
               Esse produto assim que cadastrado estará disponivel para compra
            </FieldDescription>
          </Field>
          <Field orientation="horizontal">
          <Button type="submit" variant= 'default'> 
            <Link href="/" className="flex items-center gap-2"> <PackagePlus/>Adicionar pedido</Link>
            </Button>
           
          </Field>
        </FieldGroup>
              
            </CardContent>
            
          </Card>
        </div>
      )
}



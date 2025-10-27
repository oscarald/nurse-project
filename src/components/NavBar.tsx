import Link from 'next/link'
import Image from 'next/image';
import { Button } from "./ui/button";
import { Sun } from "tabler-icons-react";

export const NavBar = () => {
  const menu = [
    {
      id:"1",
      texto: "Para Clientes",
      direccion:"/"
    },
    {
      id:"2",
      texto: "Para Enfermeras",
      direccion:"/"
    },
    {
      id:"3",
      texto: "Como Funciona",
      direccion:"/"
    },
    {
      id:"4",
      texto: "Acerca de Nosotros",
      direccion:"/about"
    }
  ]
  return (
    <div className="container mx-auto flex my-1 justify-between items-center">
      <Link href="/" >
        <Image alt='logo' src={"/image/logo.jpeg"} width={85} height={85}/>      
      </Link>
      <div className="flex gap-4">
        {menu.map((val)=>(
          <Link href={val.direccion} key={val.id}>
            <Button  variant="outline" className="cursor-pointer">
            {val.texto}
            </Button>
          </Link>
        ))}
      </div>
      <div>
        <Button variant="ghost" className='cursor-pointer'>
          <Sun size={24} color="#0080c0" />
        </Button>
        <Button
          variant="outline"
          className="bg-primary text-white mx-3 hover:bg-secondary cursor-pointer"
        >
          Iniciar Sesion
        </Button>
        <Button
          variant="outline"
          className="bg-secondary hover:bg-primary hover:text-white cursor-pointer"
        >
          Registrarse
        </Button>
      </div>
    </div>
  );
};

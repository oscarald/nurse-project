import { Button } from "./ui/button"

const Footer = () => {
  return (
    <div className="container mx-auto text-center">
        <Button variant="ghost" className="cursor-pointer">Acerca de nosotros</Button>
        <Button variant="ghost" className="cursor-pointer">Contactos</Button>
        <Button variant="ghost" className="cursor-pointer">Términos del servicio</Button>
        <Button variant="ghost" className="cursor-pointer">Pólitica de privacidad</Button>
    </div>
  )
}

export default Footer
import { Button } from "./ui/button";

export const NavBar = () => {
  return (
    <div className="container mx-auto flex my-1 justify-between ">
      <div className="cursor-pointer">Logo</div>
      <div className="flex gap-4">
        <Button variant="link" className="cursor-pointer">
          Para Clientes
        </Button>
        <Button variant="link" className="cursor-pointer">
          Para Enfermeras
        </Button>
        <Button variant="link" className="cursor-pointer">
          Como Funciona
        </Button>
        <Button variant="link" className="cursor-pointer">
          Recursos
        </Button>
      </div>
      <div>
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

import { Button } from "./ui/button";

function Hero() {
  return (
    <div className="grid content-end my-2 h-96 py-6 px-10 gap-8 bg-[url('/image/nurse.jpg')] bg-cover bg-center bg-gray-400 bg-blend-multiply">
      <div className="text-4xl font-bold text-white">
        Conecta con Cuidadore de Confianza
      </div>
      <div className="text-gray-100 tracking-wide font-medium">
        <p>
          Encuentra cuidadores calificados para tus seres queridos o para ti
          mismo.
        </p>
        <p>
          Ofrecemos una plataforma segura y facil de usar para conectar a
          familias con cuidadores experimentados.
        </p>
      </div>
      <div>
        <Button variant="outline" className="bg-primary mr-4 text-white">
          Buscar cuidadores
        </Button>
        <Button
          variant="outline"
          className="bg-secondary hover:bg-primary hover:text-white"
        >
          Para cuidadores
        </Button>
      </div>
    </div>
  );
}

export default Hero;

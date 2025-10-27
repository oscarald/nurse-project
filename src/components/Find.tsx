import { Button } from "./ui/button"

const Find = () => {
  return (
    <div className="h-72 text-center grid  content-center gap-4">
        <div className="text-4xl font-bold">Encuentra el cuidador perfecto para Hoy</div>
        <div className="text-xl text-gray-500">Registrate gratis y comienza a buscar cuidadores calificados en tu área</div>
        <div><Button className="cursor-pointer"> Comienza ahora </Button></div>
    </div>
  )
}

export default Find
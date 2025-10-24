import { Card, CardContent } from "@/components/ui/card";
import { Search, ShieldCheck, Clock } from "tabler-icons-react";
const Information = () => {
  const values = [
    {
      icon: "Search",
      title: "Búsqueda Eficiente",
      description:
        "Encuentra cuidadores calificados rápidamente con nuestra herramienta de búsqueda avanzada.",
    },
    {
      icon: "ShieldCheck",
      title: "Seguridad y confianza",
      description:
        "Todas las enfermeras son verificadas y cuentan con referencias comprobadas para tu tranquilidad.",
    },
    {
      icon: "Clock",
      title: "Flexibilidad",
      description:
        "Contrata enfermeras por hora, dia o semana, según tus necesidades especifícas.",
    },
  ];
  const IconMap: any = {
    Search: Search,
    ShieldCheck: ShieldCheck,
    Clock: Clock,
  };
  return (
    <div className="flex gap-10 text-center justify-center my-2 container mx-auto">
      {values.map((value, index) => {
        const IconComponent = IconMap[value.icon] || Search;
        return (
          <Card key={index}>
            <CardContent className="w-72">
              <div className="inline-block rounded-full justify-center bg-blue-300 p-2">
                <IconComponent size={24} color="#0080c0" />
              </div>
              <div className="text-2xl font-semibold my-2.5">{value.title}</div>
              <div className="text-gray-600">{value.description}</div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
};

export default Information;

import { Card, CardContent } from "./ui/card";
import Image from "next/image";

const Services = () => {
  const allServices = [
    {
      id: 1,
      image: "/image/img1.jpg",
      title: "Cuidado en el Hogar",
      description:
        "Cuidado personalizado de tu hogar, incluyendo asistencia con actividades diarias",
    },
    {
      id: 2,
      image: "/image/img2.png",
      title: "Asistencia Médica",
      description:
        "Cuidadores con experiencia en la administración de medicamentos y seguimiento de tratamientso médicos",
    },
    {
      id: 3,
      image: "/image/img3.jpg",
      title: "Cuidado Personal",
      description:
        "Asistencia con higiene personal, movilidad y otras necesidades específicas",
    },
  ];
  return (
    <div>
      <div>Servicios Ofrecidos</div>
      <div>
        Ofrecemos una amplia gama de servicios de cuidado para adaptarnos a tus
        necesidades
      </div>
      <div className="flex gap-10 text-center justify-center my-2 container mx-auto">
        {allServices.map((val) => (
          <Card key={val.id} className="overflow-hidden">
            <CardContent className="relative w-full h-full">
              <Image
                src={val.image}
                alt={val.description}
                fill
                className="object-cover transition-transform duration-300 hover:scale-[1.02]"
              />
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Services;

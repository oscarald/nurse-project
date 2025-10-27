//import { Card, CardContent } from "./ui/card";
//import Image from "next/image";

import { Button } from "./ui/button";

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
    <div className="my-6">
      <div className="text-4xl text-center font-bold">Servicios Ofrecidos</div>
      <div className="my-1.5 text-xl text-center text-gray-500">
        Ofrecemos una amplia gama de servicios de cuidado para adaptarnos a tus
        necesidades
      </div>
      <div className="flex gap-10 text-center justify-center my-6 container mx-auto">
        {allServices.map((val) => (
          <div className="w-full max-w-md mx-auto">
          <div className="bg-white rounded-lg shadow-lg overflow-hidden transition-all duration-300 hover:shadow-xl dark:bg-gray-950">
            <img
              src={val.image}
              alt="Product Image"
              width={600}
              height={400}
              className="w-full h-64 object-cover"
              style={{ aspectRatio: "600/400", objectFit: "cover" }}
            />
            <div className="p-4 space-y-2">
              <h3 className="text-xl font-semibold">{val.title}</h3>
              <p className="text-gray-500 dark:text-gray-400">{val.description}.</p>
            </div>
          </div>
        </div>
        ))}
      </div>
    </div>
  );
};

export default Services;

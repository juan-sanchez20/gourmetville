export const RESTAURANT_DATA: Record<string, any> = {
  "1": {
    name: "La Especial",
    rating: "4.8",
    type: "Carnes & Parrilla",
    address: "Calle 15 # 40-12, Barrio El Caudal",
    hours: "Lun - Dom: 12:00 PM - 10:00 PM",
    phone: "+57 310 123 4567",
    web: "www.laespecial.com",
    menu: {
      entradas: [
        { name: "Chunchulla Crocante", desc: "Acompañada de arepa santandereana", price: "COP 22,000" },
        { name: "Pinchos de Corazón", desc: "Tres unidades a la parrilla", price: "COP 19,000" }
      ],
      platos: [
        { name: "Baby Beef", desc: "300g de lomo tierno", price: "COP 45,000" }
      ],
      postres: [
        { name: "Leche Asada", desc: "Receta de la casa", price: "COP 12,000" }
      ]
    },
    parking: [
      { name: "Parqueadero El Caudal", dist: "20m - Calle 15" }
    ]
  },
  "2": {
    name: "Sabor Llanero",
    rating: "4.9",
    type: "Comida Típica",
    address: "Calle 40 #32-15, Centro, Villavicencio",
    hours: "Lun - Dom: 11:00 AM - 9:00 PM",
    phone: "+57 315 987 6543",
    web: "www.saborllanero.com",
    menu: {
      entradas: [
        { name: "Trio de Hayacas", desc: "Pequeñas muestras de sabor regional", price: "COP 15,000" },
        { name: "Ceviche Tropical", desc: "Pescado fresco con mango y coco", price: "COP 25,000" }
      ],
      platos: [
        { name: "Mamona a la Llanera", desc: "Porción personal con yuca y maduro", price: "COP 38,000" }
      ],
      postres: [
        { name: "Cuajada con Melao", desc: "Tradicional del Llano", price: "COP 8,000" }
      ]
    },
    parking: [
      { name: "Parqueadero Central", dist: "50m - Calle 40 #32-05" }
    ]
  },
  "3": {
    name: "Sushi Villavo",
    rating: "4.7",
    type: "Japonesa",
    address: "C.C. Amarilo, Local 204",
    hours: "Lun - Dom: 12:00 PM - 10:30 PM",
    phone: "+57 320 456 7890",
    web: "www.sushivillavo.com",
    menu: {
      entradas: [
        { name: "Edamames", desc: "Vainas de soja al vapor con sal marina", price: "COP 14,000" },
        { name: "Gyozas de Cerdo", desc: "5 unidades fritas o al vapor", price: "COP 18,000" }
      ],
      platos: [
        { name: "Philadelphia Roll", desc: "Salmón, queso crema y ajonjolí", price: "COP 32,000" }
      ],
      postres: [
        { name: "Mochi de Té Verde", desc: "Dulce japonés tradicional", price: "COP 10,000" }
      ]
    },
    parking: [
      { name: "Sótano C.C. Amarilo", dist: "Acceso por rampa principal" }
    ]
  }
};
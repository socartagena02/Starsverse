import { Products } from '../models/products-models';

export const PRODUCTS:Products[] = [
    {
        id: "audífonos-Sennheiser",
        name:"Audífonos Wireless Sennheiser Momentum",
        price: 350000,
        category: "tech",
        image: [
            "/assets/img/audifono1.webp"
        ],
        description:[
            "Batería de larga duración: ofrece hasta 60 horas de reproducción continua con cancelación de ruido activada.",
            "Cancelación activa de ruido (ANC): ajusta el aislamiento automáticamente según el entorno e incluye modo transparencia para escuchar el exterior sin quitártelos.",
            "Calidad de sonido: cuenta con transductores de 42 mm diseñados para audio de alta fidelidad.",
            "Accesorios incluidos: viene con un estuche rígido de transporte, cable de carga USB-C y cable auxiliar de audio."
        ],
        marca: "Sennheiser",
        precioOriginal: 400000,
        fechaAgregado: "2026-11-23",
        isAvailable: true,
    },
    {
        id: "smartphone-iphone",
        name:"Smartphone Iphone desplegable",
        price: 2499990,
        category: "smartphone",
        image: [
            "/assets/img/iphoneDuo.webp"
        ],
        description:[
            "Pantallas: cuenta con una pantalla externa de 5,4 pulgadas y una interna plegable Super Retina XDR de 7,6 pulgadas con ProMotion de hasta 120 Hz.",
            "Rendimiento: integra el chip Apple A20 Pro con 12 GB de RAM, refrigeración por cámara de vapor y sistema iOS 27.",
            "Cámaras y seguridad: incluye doble cámara trasera Fusion de 48 MP (principal y ultra gran angular) y lector de huellas Touch ID en el botón lateral en lugar de Face ID."
        ],
        marca: "Apple",
        precioOriginal: 2500000,
        fechaAgregado: "2026-11-23",
        isAvailable: true,
        releaseDate: "2026-10-23",
    },
    {
        id: "asus-rog-strix-scar-18",
        name:"ASUS ROG Strix SCAR 18 notebook (2026)",
        price: 5899990,
        category: "tech",
        image: [
            "/assets/img/asusRog.png"
        ],
        description:[
            "El Strix SCAR 18 2026 ofrece la mejor experiencia de juego con Windows 11 Home, con un procesador Intel® Core™ de próxima generación y una GPU NVIDIA GeForce RTX™ para portátiles de próxima generación con Advanced Optimus.® Tanto la memoria como el almacenamiento son actualizables por el usuario, soportando hasta 128GB (64+64) de memoria DDR5-6400 y 4TB (2+2) de espacio SSD ultrarrápido. Un diseño fácil de usar y sin herramientas permite actualizaciones sencillas tanto en la memoria como en las ranuras SSD, permitiéndote ampliar tu biblioteca de juegos sin complicaciones durante años.",
            "SO: Windows 11 Home",
            "Procesador: Intel® Core™ Ultra 9 290HX Plus",
            "Tarjeta de video: Geforce RTX™ 5090",
            "RAM: Memoria DDR5 Hasta 128GB",
            "Almacenamiento: PCle 5.0 de 4TB en RAID 0",
        ],
        marca: "Asus",
        precioOriginal: 6999990,
        fechaAgregado: "2026-11-23",
        isAvailable: true,
        releaseDate: "Q1 2026"

    },
    {
        id: "samsung-galaxy-s26-ultra",
        name:"Smartphone Samsung Galaxy S26 Ultra 5G",
        price: 1048897,
        category: "Smartphone",
        image: [
            "/assets/img/samsung_galaxy_s26.webp"
        ],
        description:[
            "Pantalla: incorpora un panel Dynamic AMOLED 2X de 6,9 pulgadas (QHD+) a 120 Hz con tecnología antirreflejos y función integrada Privacy Display para ocultar el contenido desde ángulos laterales.",
            "Cámaras: monta cuatro sensores traseros liderados por una cámara principal de 200 MP (con apertura f/1.4 más luminosa), un ultra gran angular de 50 MP y dos teleobjetivos (50 MP y 10 MP), más grabación en 8K.",
            "Potencia y batería: lleva el procesador Snapdragon 8 Elite Gen 5 (3 nm), 12 GB de RAM, resistencia IP68 y batería de 5.000 mAh con hasta 31 horas de reproducción de video."
        ],
        marca: "Samsung",
        precioOriginal: 1619990,
        fechaAgregado: "2026-11-23",
        isAvailable: true,
        releaseDate: "2026-02-25"

    },
    {
        id: "iphone-18-pro-max",
        name:"Smartphone Iphone 18 pro max",
        price: 1599990,
        category: "Smartphone",
        image: [
            "/assets/img/Iphone18pro_max.jpg"
        ],
        description:[
            "Pantalla: equipa un panel OLED Super Retina XDR de 6,9 pulgadas con tasa adaptativa de hasta 120 Hz, recubrimiento antirreflejos y brillo máximo de 3.000 nits en exteriores.",
            "Cámaras: estrena un sistema triple trasero de 48 MP con apertura física variable en el lente principal y teleobjetivo con zoom óptico de calidad de hasta 8x, además de cámara frontal de 18 MP.",
            "Potencia y batería: funciona con el chip A20 Pro de 2 nm, 12 GB de RAM y alcanza hasta 45 horas de reproducción de video con carga rápida al 50 % en unos 15 minutos."
        ],
        marca: "Apple",
        precioOriginal: 1869990,
        fechaAgregado: "2026-11-24",
        isAvailable: true,
        releaseDate: "2026-09-22"
    },
    {
        id: "smartphone-xiaomi-18-pro-max",
        name:"Smartphone Xiaomi 18 pro max",
        price: 0, // Aún no sale
        category: "Smartphone",
        image: [
            "/assets/img/xiaomi18pro_max.jpg"
        ],
        description:[
           "Doble pantalla: integra un panel principal AMOLED LTPO de 6,9 pulgadas (1 a 120 Hz, 4.000 nits de brillo máximo) con función de privacidad en pantalla, además de una pantalla trasera AMOLED de 2,9 pulgadas (120 Hz) en el módulo de cámaras para ver notificaciones, controlar apps o usar las cámaras principales en selfies.",
           "Rendimiento: funciona con el procesador Snapdragon 8 Elite Extreme Gen 6 (2 nm), acompañado de 12 GB o 16 GB de RAM y sistema Xiaomi HyperOS 4 basado en Android 17.",
           "Cámaras Leica: incorpora un sistema triple trasero con lente principal de 200 MP (OIS), teleobjetivo periscópico de 200 MP (zoom óptico 3,2x y enfoque macro) y ultra gran angular de 50 MP, más una cámara frontal de 50 MP y grabación en 8K.",
           "Batería y carga: cuenta con batería de silicio-carbono de 7.050 mAh en su versión global (8.500 mAh en la versión china), carga rápida por cable de 100 W y carga inalámbrica de 50 W.",
           "Resistencia y biometría: incluye certificación IP68 contra agua y polvo, lector de huellas ultrasónico en pantalla y refrigeración 3D IceLoop."
        ],
        marca: "Xiaomi",
        fechaAgregado: "2026-11-24",
        isCommingSoon: true,
        releaseDate: "2026-12-15",
        isAvailable: false,
    },
    {
        id: "samsung-galaxy-Z-fold8-ultra",
        name:"Smartphone Samsung Galaxy Z Fold8 Ultra 5G",
        price: 2609990, 
        category: "Smartphone",
        image: [
            "/assets/img/Samsung_Galaxy_ZFold8.webp"
        ],
        description:[
            "Acabado Graphite: cuerpo en tono gris oscuro mate con marco de aluminio Armor y trasera de vidrio Gorilla Glass Victus 2.",
            "Módulo de cámaras vertical: tres lentes alineados en el borde superior izquierdo, liderados por el sensor principal de 200 MP.",
            "Pantalla interna de 8 pulgadas: panel desplegable Dynamic AMOLED 2X con bordes muy delgados y cámara frontal perforada en la mitad derecha.",
        ],
        marca: "Samsung",
        precioOriginal: 2799990,
        fechaAgregado: "2026-11-24",
        isAvailable: true,
        releaseDate: "2026-08-07"
    },
    {
        id: "honor-600",
        name:"Smartphone Honor 600 512GB Naranja",
        price: 679990, 
        category: "Smartphone",
        image: [
            "/assets/img/honor600_naranja.jpg"
        ],
        description:[
            "Acabado Graphite: cuerpo en tono gris oscuro mate con marco de aluminio Armor y trasera de vidrio Gorilla Glass Victus 2.",
            "Módulo de cámaras vertical: tres lentes alineados en el borde superior izquierdo, liderados por el sensor principal de 200 MP.",
            "Pantalla interna de 8 pulgadas: panel desplegable Dynamic AMOLED 2X con bordes muy delgados y cámara frontal perforada en la mitad derecha.",
        ],
        marca: "Honor",
        precioOriginal: 749990,
        fechaAgregado: "2026-11-24",
        isAvailable: true,
        releaseDate: "2026-06-23"
    },
];
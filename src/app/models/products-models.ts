export interface Products {
    id: string;
    name: string;
    price: number;
    category: string;
    image: string[];
    description: string[];
    marca: string;

    precioOriginal?: number;
    fechaAgregado?: string

    isCommingSoon?: boolean;
    releaseDate?: string; 
    isAvailable: boolean;
}
import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Product {
    id: string;
    name: string;
    description: string;
    imageUrl: string;
    category: ProductCategory;
    price: bigint;
}
export enum ProductCategory {
    men = "men",
    accessories = "accessories",
    women = "women"
}
export interface backendInterface {
    getAllAccessories(): Promise<Array<Product>>;
    getAllMenProducts(): Promise<Array<Product>>;
    getAllProducts(): Promise<Array<Product>>;
    getAllWomenProducts(): Promise<Array<Product>>;
    getNewsletterSubscribers(): Promise<Array<string>>;
    getProduct(id: string): Promise<Product>;
    getProductsByCategory(category: ProductCategory): Promise<Array<Product>>;
    seedProducts(): Promise<void>;
    subscribeToNewsletter(email: string): Promise<void>;
}

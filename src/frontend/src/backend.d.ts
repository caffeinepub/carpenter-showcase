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
    id: bigint;
    imageUrls: Array<string>;
    name: string;
    description: string;
    maxPrice: bigint;
    category: string;
    minPrice: bigint;
}
export interface backendInterface {
    addProduct(name: string, description: string, minPrice: bigint, maxPrice: bigint, category: string, imageUrls: Array<string>): Promise<void>;
    addToCart(productId: bigint): Promise<void>;
    getAllProducts(): Promise<Array<Product>>;
    getCart(): Promise<{
        remainingBudget: bigint;
        totalCost: bigint;
        items: Array<Product>;
        budget: bigint;
        isAffordable: boolean;
    }>;
    getProductsByBudget(): Promise<{
        affordable: Array<Product>;
        expensive: Array<Product>;
        midRange: Array<Product>;
    }>;
    removeFromCart(productId: bigint): Promise<void>;
    setBudget(amount: bigint): Promise<void>;
}

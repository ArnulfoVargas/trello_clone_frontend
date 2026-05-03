import { atom } from "nanostores"


export const user = atom<{ name: string, email: string } | null>(null)
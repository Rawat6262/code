import { useContext, createContext } from "react";
let Theme = createContext();

export default Theme;

export let Themeprovider = Theme.Provider;

export function Usetheme() {
    return useContext(Theme);
}
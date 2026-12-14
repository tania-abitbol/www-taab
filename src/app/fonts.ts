import { Roboto, Lexend_Deca, Pacifico, Baloo_2 } from "next/font/google";

const pacifico = Pacifico({ subsets: ["latin"], weight: ["400"], variable: "--font-pacifico" });
const baloo = Baloo_2({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-baloo" });
const roboto = Roboto({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-roboto" });
const lexendDeca = Lexend_Deca({ subsets: ["latin"], weight: ["600"], variable: "--font-lexend-deca" });

export const fontVariables = `${roboto.variable} ${lexendDeca.variable} ${pacifico.variable} ${baloo.variable}`;

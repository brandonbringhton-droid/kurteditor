import "./globals.css";import Header from "@/components/Header";import Footer from "@/components/Footer";import Lily from "@/components/Lily";
import type {Metadata} from "next";
export const metadata:Metadata={title:"Kurt Editor — Seu vídeo. Outro nível.",description:"Edição profissional para YouTube, Shorts, Reels, TikTok, thumbnails e lives. Planos a partir de R$150/mês."};
export default function RootLayout({children}:{children:React.ReactNode}){
 return(<html lang="pt-BR"><body><Header/><main className="pt-24">{children}</main><Footer/><Lily/></body></html>);}

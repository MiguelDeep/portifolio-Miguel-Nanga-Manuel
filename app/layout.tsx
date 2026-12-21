import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { title: 'Miguel Manuel | IT Support & Networking', description: 'Portfólio profissional de Miguel Manuel, Técnico de Informática e estudante de Engenharia de Redes e Segurança Informática.', icons: {icon:'/icon.svg'} };
export default function RootLayout({children}: Readonly<{children:React.ReactNode}>) {return <html lang="pt-PT"><body>{children}</body></html>}

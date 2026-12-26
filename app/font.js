import { Montserrat } from 'next/font/google'
import { Jersey_15 } from 'next/font/google'
export const montserrat = Montserrat({
    weight: ['400', '500', '300', '600', '700', '800'],
    subsets: ['latin'],
    variable: "--font-montserrat",
})
export const jersey = Jersey_15({
    weight: "400",
    subsets: ['latin'],
    
})
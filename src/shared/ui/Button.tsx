import { ButtonHTMLAttributes } from "react"

export const Button = ({children, className, ...props}: ButtonHTMLAttributes<HTMLButtonElement>) => {
    return (
        <button className={`flex justify-center items-center cursor-pointer ${className}`} {...props}>
            {children}
        </button>
    )
}
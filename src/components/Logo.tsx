import Image from "../assets/logo.svg"

export function Logo() {
    return (
        <>
            <img src={Image} className="max-w-42 md:max-w-52"></img>
        </>
    )
}
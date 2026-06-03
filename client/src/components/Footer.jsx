import { useRouter } from "next/router";

const Footer = () => {

    const router = useRouter()

    return (
        <footer className="">
            <div className="container px-3 py-2 mx-auto">
                <div className="flex flex-col items-center text-center">
                    <div className="flex flex-col mt-4 items-center sm:flex-row sm:justify-center gap-5">
                       
                    </div>
                </div>
            </div>
        </footer>
    )
}

export default Footer;
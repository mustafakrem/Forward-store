import Navbar from "@/components/navbar/navbar";
import "@/app/globals.css"


export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <main>
            <Navbar />
            {children}
        </main>

    );
}

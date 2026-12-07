import { Header, Footer } from "@/components/layout/root";

export default function RootLayout({ children }: LayoutProps<"/">) {
    return (
        <>
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
        </>
    );
}

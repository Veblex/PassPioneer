import Link from "next/link";

export function Footer() {
    return (
        <footer className="border-t-[1px]">
            <div className="pt-10 pb-12 px-2 mx-auto container">
                <div className="flex flex-row gap-4">
                    <div className="max-w-[500px]">
                        <p className="text-2xl mb-2">PassPioneer</p>
                        <p className="text-sm text-muted-foreground mb-8">
                            Secure your accounts with PassPioneer, an open-source two-factor authentication app. Enjoy features like easy code management, next-code preview. Organize your codes effortlessly with grouping and sorting
                        </p>
                        <p className="text-sm text-muted-foreground">This project is developed and maintained by <Link className="underline" href="https://kimlukas.com" target="_blank">Kim Lukas Myrvold</Link></p>
                        <p className="text-sm text-muted-foreground">&copy; {new Date().getFullYear()} PassPioneer. All rights reserved. <Link className="underline" href="https://github.com/kimlukasmyrvold/PassPioneer/blob/main/LICENSE" target="_blank">MIT</Link> License</p>
                    </div>
                </div>
            </div>
        </footer>
    );
}
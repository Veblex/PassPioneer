import { Button } from "@/components/ui/button";

export default function Home() {
    return (
        <>
            <div className="container mx-auto px-2 py-8">
                <div className="flex flex-col gap-6">
                    <div className="max-w-[70ch] space-y-4 text-balance">
                        <p className="text-3xl font-semibold lg:text-5xl">
                            <span className="gradient">PassPioneer</span>,
                            <br />
                            The Ultimate Login Manager
                        </p>
                        <p className="text-xl text-muted-foreground">
                            Manage all your logins and 2FA{"'"}s in one place.
                        </p>
                    </div>
                </div>
            </div>

            <div className="container mx-auto px-2">
                <div className="flex gap-4">
                    <Button>Primary</Button>
                    <Button variant="secondary">Secondary</Button>
                    <Button variant="outline">Outline</Button>
                    <Button variant="destructive">Destructive</Button>
                    <Button variant="ghost">Ghost</Button>
                    <Button variant="link">Link</Button>
                </div>

                <div className="mt-8 flex gap-4">
                    <Button>Default</Button>
                    <Button size="sm">Small</Button>
                    <Button size="lg">Large</Button>
                    <Button size="icon">Icon</Button>
                </div>
            </div>
        </>
    );
}

import { Button } from "@/components/ui/button";

export default function Home() {
    return (
        <div className="container mx-auto px-2 py-8">
            <p>Hello world</p>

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
    );
}

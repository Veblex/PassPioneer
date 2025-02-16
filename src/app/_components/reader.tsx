'use client'

import { useState } from "react";
import { QrScanner } from "~/app/_components/qrScanner";

export function Reader() {
    const [scannedData, setScannedData] = useState<string | null>(null);

    const handleScan = (data: string) => {
        if (data) setScannedData(data);
    };

    const handleError = (err: Error) => {
        console.log("Error scanning QR Code: ", err);
    };

    return (
        <div className="flex flex-col gap-2">
            <p className="text-2xl">Reader</p>

            <div className="border-[1px] border-muted rounded-xl overflow-hidden">
                <QrScanner onScan={handleScan} onError={handleError} />
            </div>

            {scannedData && (
                <div className="mt-2">
                    <p className="text-muted-foreground">Scanned Data: <span className="text-foreground">{scannedData}</span></p>
                </div>
            )}
        </div>
    )
}
'use client'

import { useState } from "react";
import QrScanner from "./qrScanner";

export function Reader() {
    const [scannedData, setScannedData] = useState(null);

    const handleScan = (data: any) => {
        if (data) {
            setScannedData(data);
        }
    };

    const handleError = (err: any) => {
        console.error("Error scanning QR Code: ", err);
    };

    return (
        <>
            <p>Reader</p>

            <QrScanner
                onScan={handleScan}
                onError={handleError}
            />

            {scannedData && (
                <div>
                    <h2>Scanned Data:</h2>
                    <p>{scannedData}</p>
                </div>
            )}
        </>
    )
}
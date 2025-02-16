import { type FC, useEffect, useRef } from "react";
import jsQR from "jsqr";

export interface QrScannerProps {
    onScan: (data: string) => void;
    onError?: (error: Error) => void;
    cameraMode?: "user" | "environment";
}

export const QrScanner: FC<QrScannerProps> = ({ onScan, onError, cameraMode = "environment" }) => {
    const videoRef = useRef<HTMLVideoElement | null>(null);
    const canvasRef = useRef<HTMLCanvasElement | null>(null);

    useEffect(() => {
        let stream: MediaStream | null = null;

        const startScanner = () => {
            navigator.mediaDevices
                .getUserMedia({ video: { facingMode: cameraMode } })
                .then((mediaStream) => {
                    stream = mediaStream;
                    if (videoRef.current) videoRef.current.srcObject = mediaStream;
                })
                .catch((err) => {
                    if (onError) onError(err as Error);
                });
        };

        startScanner();

        return () => {
            if (stream) stream.getTracks().forEach((track) => track.stop());
        };
    }, [cameraMode, onError]);

    useEffect(() => {
        const scanQRCode = () => {
            const canvas = canvasRef.current;
            const video = videoRef.current;

            if (!canvas || !video) return;

            const ctx = canvas.getContext("2d");
            if (!ctx) return;

            canvas.width = 640;
            canvas.height = 360;

            if (video.readyState === video.HAVE_ENOUGH_DATA) {
                ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
                const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
                const code = jsQR(imageData.data, imageData.width, imageData.height);

                if (code && onScan) onScan(code.data);
            }

            requestAnimationFrame(scanQRCode);
        };

        scanQRCode();
    }, [onScan]);

    return (
        <div>
            <video ref={videoRef} autoPlay style={{ display: "none" }} />
            <canvas ref={canvasRef} />
        </div>
    );
};

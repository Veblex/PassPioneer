import React, { useEffect, useRef } from "react";
import PropTypes from "prop-types";
import jsQR from "jsqr";

const QrScanner = ({ onScan, onError, cameraMode = "environment" }) => {
    const videoRef = useRef(null);
    const canvasRef = useRef(null);

    useEffect(() => {
        const startScanner = () => {
            navigator.mediaDevices
                .getUserMedia({
                    video: {
                        facingMode: cameraMode, // Use the cameraMode prop here
                    },
                })
                .then((stream) => {
                    if (videoRef.current) videoRef.current.srcObject = stream;
                })
                .catch((err) => {
                    if (onError) onError(err);
                });
        };

        startScanner();

        return () => {
            if (videoRef.current && videoRef.current.srcObject) {
                const tracks = videoRef.current.srcObject.getTracks();
                tracks.forEach((track) => track.stop());
            }
        };
    }, [cameraMode, onError]); // Re-run when cameraMode changes

    useEffect(() => {
        const scanQRCode = () => {
            const canvas = canvasRef.current;
            const video = videoRef.current;

            if (!canvas || !video) return;

            const ctx = canvas.getContext("2d");
            canvas.width = 300; // Default width
            canvas.height = 300; // Default height

            if (video.readyState === video.HAVE_ENOUGH_DATA) {
                ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
                const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
                const code = jsQR(imageData.data, imageData.width, imageData.height);

                if (code && onScan) {
                    onScan(code.data); // Pass the scanned value
                }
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

QrScanner.propTypes = {
    onScan: PropTypes.func.isRequired,
    onError: PropTypes.func,
    cameraMode: PropTypes.oneOf(["user", "environment"]), // Add prop validation
};
export default QrScanner;
'use client'


import { useState } from "react";
import { QrReader } from "react-qr-reader";

export function Reader() {
    const [data, setData] = useState("No result");

    function onRes(result: any, error: any) {
        if (!!result) {
            setData(result?.text);
        }

        if (!!error) {
            console.info(error);
        }
    }

    return (
        <>
            <QrReader onResult={onRes} constraints={{ facingMode: "environment" }} containerStyle={{ width: "40%", height: "40%" }} />
        </>
    )
}
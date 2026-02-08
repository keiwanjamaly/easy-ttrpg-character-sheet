import brotliPromise from 'brotli-wasm';
import { encode as base32768Encode, decode as base32768Decode } from 'base32768';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
let brotliInstance: any | null = null;

async function getBrotli() {
    if (!brotliInstance) {
        brotliInstance = await brotliPromise;
    }
    return brotliInstance;
}

export async function compress(data: unknown, encoding: 'base32768' | 'base64' = 'base32768'): Promise<string> {
    const brotli = await getBrotli();
    const jsonString = JSON.stringify(data);
    const textEncoder = new TextEncoder();
    const encodedData = textEncoder.encode(jsonString);

    // Quality 11 is max
    const compressed = brotli.compress(encodedData, { quality: 11 });

    if (encoding === 'base64') {
        const binString = Array.from(compressed as Uint8Array).map((byte: number) => String.fromCharCode(byte)).join('');
        return btoa(binString); // Standard Base64
    }

    return base32768Encode(compressed);
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export async function decompress(str: string): Promise<any> {
    const brotli = await getBrotli();

    let compressedData: Uint8Array;

    // Auto-detect encoding strategy
    // Base32768 uses high Unicode codepoints. Base64 is ASCII only.
    const isBase64 = /^[A-Za-z0-9+/=]+$/.test(str.trim());

    if (isBase64) {
        const binString = atob(str.trim());
        compressedData = new Uint8Array(binString.length);
        for (let i = 0; i < binString.length; i++) {
            compressedData[i] = binString.charCodeAt(i);
        }
    } else {
        compressedData = base32768Decode(str);
    }

    const decompressed = brotli.decompress(compressedData);
    const textDecoder = new TextDecoder();
    const jsonString = textDecoder.decode(decompressed);
    return JSON.parse(jsonString);
}

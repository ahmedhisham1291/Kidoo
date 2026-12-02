import { CryptoDigestAlgorithm, CryptoEncoding, digestStringAsync } from 'expo-crypto';

/** SHA-384 (base64) of the game file on iOS, Android and TV. Web version: sha384.web.ts. */
export function sha384Base64(text: string): Promise<string> {
  return digestStringAsync(CryptoDigestAlgorithm.SHA384, text, { encoding: CryptoEncoding.BASE64 });
}

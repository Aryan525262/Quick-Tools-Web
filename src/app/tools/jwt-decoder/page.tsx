import type { Metadata } from "next";
import ToolLayout from "@/components/ToolLayout";
import JwtDecoderClient from "./JwtDecoderClient";

export const metadata: Metadata = {
  title: "Free Online JWT Decoder & Expiration Checker (Client-Side)",
  description:
    "Decode JSON Web Tokens (JWT) instantly in your browser. Inspect header algorithms, payload claims, and token expiration without sending tokens to a server.",
};

export default function JwtDecoderPage() {
  return (
    <ToolLayout
      title="JWT Decoder & Expiration Inspector"
      description="Decode Base64URL-encoded JSON Web Tokens to inspect header metadata, user claims, and human-readable expiration timestamps—100% locally in your browser."
      adSlotId="2233445566"
      guideTitle="How to Decode a JSON Web Token Safely"
      guideSteps={[
        "Copy your JWT string (without the 'Bearer ' prefix) and paste it into the input box above.",
        "The tool immediately splits the token into Header and Payload segments and decodes them using browser-native Base64URL parsing.",
        "If an 'exp' (Expiration Time) Unix timestamp is present, an automatic status banner displays whether the token is active or expired.",
      ]}
      faqs={[
        {
          question: "Is it safe to paste production JWTs here?",
          answer:
            "Yes. Decoding happens exclusively in client-side JavaScript inside your browser tab. No network requests are made with your token.",
        },
        {
          question: "Can anyone decode a JWT without the secret key?",
          answer:
            "Yes. Standard JWTs (JWS) are Base64URL-encoded, not encrypted. Anyone with the token can read its payload, while the secret key is only required to verify or forge the signature.",
        },
      ]}
    >
      <JwtDecoderClient />
    </ToolLayout>
  );
}
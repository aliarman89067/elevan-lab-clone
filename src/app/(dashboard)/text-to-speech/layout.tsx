import { ReactNode } from "react";
import { TextToSpeechLayout } from "@/features/text-to-speech/views/text-to-speech-layout";

export default function Layout({ children }: { children: ReactNode }) {
  return <TextToSpeechLayout>{children}</TextToSpeechLayout>;
}

import type { Metadata } from "next";
import AiStudio from "../../components/design-studio/AiStudio";

export const metadata: Metadata = {
  title: "Design Aspiration | AxelTech",
  description:
    "Describe your business and let AI design a homepage concept around it.",
};

export default function Page() {
  return (
    <main>
      <AiStudio />
    </main>
  );
}

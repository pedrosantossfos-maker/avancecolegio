import type { Metadata } from "next";
import Review from "./Review";

export const metadata: Metadata = {
  title: "Revisão responsiva | Colégio Avance",
  description: "Visualizador de revisão da landing page",
  robots: { index: false, follow: false },
  alternates: { canonical: "/revisao" },
};

export default function ReviewPage() { return <Review />; }

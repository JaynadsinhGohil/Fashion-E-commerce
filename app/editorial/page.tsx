import type { Metadata } from "next";
import { EditorialIndex } from "@/components/editorial/editorial-index";

export const metadata: Metadata = {
  title: "Editorial Journal",
  description:
    "Read Maison Éléra fashion essays on minimalism, tailoring, provenance, and seasonal campaigns.",
};

export default function EditorialPage() {
  return <EditorialIndex />;
}

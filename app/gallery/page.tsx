import type { Metadata } from "next";
import { Gallery } from "@/components/portfolio/gallery";
import { PageLayout } from "@/components/portfolio/page-layout";

const title = "Gallery";
const description = "Browse illustrations of teacher training, computing workshops and digital education. Approved event photos can be added here.";
export const metadata: Metadata = { title, description };

export default function GalleryPage() {
  return <PageLayout title={title} intro={description}><Gallery /></PageLayout>;
}

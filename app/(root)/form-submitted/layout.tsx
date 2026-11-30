import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: {
    canonical: "/form-submitted",
  },
};

export default function FormSubmittedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}

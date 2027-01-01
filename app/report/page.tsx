import { Suspense } from "react";
import type { Metadata } from "next";
import { ReportForm } from "@/components/ReportForm";

export const metadata: Metadata = {
  title: "Report / request a correction",
  description: "Report wrong listing information, closures, or changes in foreigner acceptance. Venue owners welcome.",
  alternates: { canonical: "/report" },
};

export default function ReportPage() {
  return (
    <main className="container">
      <Suspense>
        <ReportForm />
      </Suspense>
    </main>
  );
}

"use client";
import dynamic from "next/dynamic";

const DataSWR = dynamic(() => import("@/components/ui/DataSWR"), {
  ssr: false,
  loading: () => <div>Loading...</div>,
});

export default function SWRShowcase() {
  return (
    <div className="my-8">
      <h2 className="text-xl font-bold mb-2">SWR Data Example</h2>
      <DataSWR />
    </div>
  );
} 
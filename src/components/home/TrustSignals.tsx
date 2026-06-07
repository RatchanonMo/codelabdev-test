"use client"
import { Card } from "@heroui/react";
import { trustSignals } from "@/lib/mock-data";

export function TrustSignals() {
  return (
    <section className="py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {trustSignals.map((signal) => (
            <Card key={signal.id} className="border-0 bg-default-100 p-6 shadow-none">
              <div className="flex flex-col items-center text-center">
                <span className="text-4xl mb-3">{signal.icon}</span>
                <Card.Title className="font-semibold mb-1">{signal.title}</Card.Title>
                <Card.Description className="text-sm text-default-600">{signal.description}</Card.Description>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

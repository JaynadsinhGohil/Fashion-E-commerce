"use client";

import React from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export function SizeGuideDialog({
  triggerClassName = "",
}: {
  triggerClassName?: string;
}) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <button
          type="button"
          className={`text-[11px] tracking-[0.16em] uppercase text-stone underline underline-offset-4 transition-colors hover:text-obsidian ${triggerClassName}`}
        >
          Size Guide
        </button>
      </DialogTrigger>
      <DialogContent className="max-h-[90dvh] max-w-xl overflow-y-auto border-hairline bg-ivory text-obsidian sm:rounded-none">
        <DialogHeader>
          <p className="editorial-label text-stone">Garment Measurements</p>
          <DialogTitle className="font-serif text-3xl font-light">
            Size &amp; Fit Guide
          </DialogTitle>
          <DialogDescription className="text-xs text-stone">
            Maison Éléra silhouettes are cut for an architectural, effortless
            drape. If between sizes, consider sizing down for a closer shoulder
            fit.
          </DialogDescription>
        </DialogHeader>

        <Tabs defaultValue="ready-to-wear" className="mt-4">
          <TabsList className="grid w-full grid-cols-2 rounded-none bg-offwhite p-1">
            <TabsTrigger
              value="ready-to-wear"
              className="rounded-none text-xs tracking-[0.14em] uppercase"
            >
              Ready-to-Wear
            </TabsTrigger>
            <TabsTrigger
              value="footwear"
              className="rounded-none text-xs tracking-[0.14em] uppercase"
            >
              Footwear (EU)
            </TabsTrigger>
          </TabsList>

          <TabsContent value="ready-to-wear" className="mt-4">
            <div className="overflow-x-auto border border-hairline">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-hairline bg-offwhite text-[10px] tracking-[0.18em] uppercase text-stone">
                  <tr>
                    <th className="px-4 py-3">Size</th>
                    <th className="px-4 py-3">FR / EU</th>
                    <th className="px-4 py-3">Chest (cm)</th>
                    <th className="px-4 py-3">Waist (cm)</th>
                    <th className="px-4 py-3">Hip (cm)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-hairline">
                  {[
                    ["XS", "34", "80–84", "62–66", "88–92"],
                    ["S", "36", "84–88", "66–70", "92–96"],
                    ["M", "38–40", "88–94", "70–76", "96–102"],
                    ["L", "42", "94–100", "76–82", "102–108"],
                    ["XL", "44", "100–106", "82–88", "108–114"],
                  ].map((row) => (
                    <tr key={row[0]}>
                      <td className="px-4 py-3 font-medium">{row[0]}</td>
                      <td className="px-4 py-3 text-stone">{row[1]}</td>
                      <td className="px-4 py-3 font-mono">{row[2]}</td>
                      <td className="px-4 py-3 font-mono">{row[3]}</td>
                      <td className="px-4 py-3 font-mono">{row[4]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </TabsContent>

          <TabsContent value="footwear" className="mt-4">
            <div className="overflow-x-auto border border-hairline">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-hairline bg-offwhite text-[10px] tracking-[0.18em] uppercase text-stone">
                  <tr>
                    <th className="px-4 py-3">EU</th>
                    <th className="px-4 py-3">US Women</th>
                    <th className="px-4 py-3">US Men</th>
                    <th className="px-4 py-3">Foot Length (cm)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-hairline">
                  {[
                    ["37", "7", "5.5", "23.5"],
                    ["38", "8", "6.5", "24.2"],
                    ["39", "9", "7", "24.8"],
                    ["40", "10", "7.5", "25.5"],
                    ["41", "11", "8.5", "26.2"],
                    ["42", "—", "9.5", "26.8"],
                    ["43", "—", "10.5", "27.5"],
                  ].map((row) => (
                    <tr key={row[0]}>
                      <td className="px-4 py-3 font-medium">{row[0]}</td>
                      <td className="px-4 py-3">{row[1]}</td>
                      <td className="px-4 py-3">{row[2]}</td>
                      <td className="px-4 py-3 font-mono">{row[3]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}

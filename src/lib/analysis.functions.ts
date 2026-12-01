import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { DEMO } from "@/data/jaipur";
import { analyseDemo, findArea } from "./analysis";
import { analyseLive, hasPlacesCredentials } from "./places.server";
import type { AnalysisResult } from "./types";

const schema = z.object({
  location: z.string().trim().min(2, "Enter a location").max(120),
  category: z.enum(["all", "cafe", "restaurant", "grocery", "gym", "clothing"]),
  radius: z.union([z.literal(1), z.literal(2), z.literal(5)]),
});

export type AnalyseResponse = { ok: true; result: AnalysisResult } | { ok: false; error: string };

export const analyseLocation = createServerFn({ method: "POST" })
  .inputValidator((d) => schema.parse(d))
  .handler(async ({ data }): Promise<AnalyseResponse> => {
    if (hasPlacesCredentials()) {
      try {
        const live = await analyseLive(data);
        const areaId = findArea(DEMO, data.location);
        return { ok: true, result: { ...live, areaId } };
      } catch (e) {
        console.error("Live Places lookup failed, falling back to demo data", e);
      }
    }
    const demo = analyseDemo(DEMO, data);
    if (!demo) {
      return {
        ok: false,
        error:
          "Demo mode covers Malviya Nagar, Vaishali Nagar and Mansarovar in Jaipur. Try one of those areas.",
      };
    }
    return { ok: true, result: demo };
  });

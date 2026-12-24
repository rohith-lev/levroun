import { updatedProduction } from "./content";
import connectDB from "./mongodb";
import mongoose from "mongoose";
import { cache } from "react";
import { defaults, Content } from "./content";
export async function collection() {
  if (!(await connectDB())) throw Error("Database unavailable");
  return mongoose.connection.collection("siteContent");
}
export const site = cache(async (): Promise<Content> => {
  if (!process.env.MONGODB_URI) return defaults;
  try {
    const data = {
      ...defaults,
      ...(await (await collection()).findOne({ key: "main" }))?.live,
    };
    return { ...data, gstin:data.gstin||defaults.gstin, production: updatedProduction(data.production) };
  } catch {
    return defaults;
  }
});
type Place = {googleMapsUri:string;displayName:{text:string};rating:number;userRatingCount:number;reviews?:{name:string;rating:number;relativePublishTimeDescription?:string;text?:{text:string};authorAttribution:{displayName:string;uri:string;photoUri?:string};googleMapsUri?:string}[];attributions?:{provider:string;providerUri:string}[]};
export async function google(place: string):Promise<Place|null> {
  if (!place || !process.env.GOOGLE_PLACES_KEY) return null;
  try {
    const res = await fetch(
      "https://places.googleapis.com/v1/places/" + encodeURIComponent(place),
      {
        headers: {
          "X-Goog-Api-Key": process.env.GOOGLE_PLACES_KEY,
          "X-Goog-FieldMask":
            "displayName,reviews,googleMapsUri,rating,userRatingCount,attributions",
        },
        cache: "no-store",
        signal: AbortSignal.timeout(4000),
      },
    );
    return res.ok ? await res.json() : null;
  } catch {
    return null;
  }
}

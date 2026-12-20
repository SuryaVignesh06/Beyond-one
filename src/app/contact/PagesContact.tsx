"use client";
import { useSearchParams } from "next/navigation";
import { parseServiceInterest } from "@/lib/enquiry-schema";
import { ContactForm } from "@/components/forms/ContactForm";

export function PagesContact({email}:{email:string}){
 const service=parseServiceInterest(useSearchParams().get("service") ?? undefined);
 return <ContactForm key={service} initialService={service} fallbackEmail={email} emailConfigured={false}/>;
}

import { Plus } from "lucide-react";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqJsonLd } from "@/lib/jsonLd";
import s from "./homepage.module.css";

export function Questions({ items, path }: { items: string[][]; path: string }) {
  return (
    <>
      <JsonLd data={faqJsonLd(items.map(([question, answer]) => ({ question, answer })), path)} />
      <div className={s.questions}>
        {items.map(([question, answer]) => (
          <details key={question}>
            <summary>{question}<Plus aria-hidden size={20} /></summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
    </>
  );
}

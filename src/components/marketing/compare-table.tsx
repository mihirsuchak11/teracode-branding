import { readOn, rivals } from "@/content/proof";
import s from "./home.module.css";

export function CompareTable({ rows, from, brief }: { rows: [string, ...string[]][]; from: string[][]; brief?: boolean }) {
  return (
    <>
      <table className={s.compare} data-brief={brief}>
        <thead>
          <tr><td />{rivals.map(name => <th key={name} scope="col">{name}</th>)}</tr>
        </thead>
        <tbody data-rise-each>
          {rows.map(([question, ...answers]) => (
            <tr key={question}>
              <th scope="row">{question}</th>
              {answers.map((answer, i) => <td key={rivals[i]} data-name={rivals[i]}>{answer}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
      <p className={s.note}>
        From each company’s public pages, read on {readOn}. “Not stated” means we didn’t find it there. Sources:{" "}
        {from.map(([name, url], i) => <span key={url}>{i > 0 && ", "}<a href={url}>{name}</a></span>)}.
      </p>
    </>
  );
}

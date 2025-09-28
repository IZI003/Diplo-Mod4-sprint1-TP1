import type { PriceCardProps } from "../modelos/PriceCardProps";

export default function PriceCard({ title, price, tag, items, cta, featured }: PriceCardProps) {
    return (
        <div
            className={`p-6 rounded-2xl bg-white flex flex-col border ${
            featured ? "border-blue-700 shadow-sm" : ""
            }`}
            >
                <h3 className="text-lg font-semibold">{title}</h3>
                <p className="text-slate-600 mt-1">{tag}</p>
                <div className="text-3xl font-extrabold mt-4">{price}</div>
                <ul className="mt-4 space-y-2 text-slate-700">
                    {
                        items.map((it: string) => (
                            <li key={it} className="flex items-start gap-2">
                             {it}
                            </li>
                        ))
                    }
                </ul>
                <a
                    href="#cta"
                    className={`mt-6 px-4 py-2 rounded-xl text-center border ${
                    featured ? "bg-blue-700 text-white hover:bg-blue-800 border-blue-700" : "hover:border-blue-700 hover:text-blue-700"
                    }`}
                    >
                    {cta}
                </a>
        </div>
    );
}
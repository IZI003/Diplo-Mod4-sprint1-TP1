

export default function FaqItem({ q, a }: { q: string; a: string }) {
    return (
        <details className="p-4 rounded-xl  group border bg-white/70 backdrop-blur">
            <summary className="font-medium cursor-pointer flex items-center justify-between">
                {q}
            </summary>
            <p className="mt-2 text-slate-600 ">{a}</p>
        </details>
    );
}
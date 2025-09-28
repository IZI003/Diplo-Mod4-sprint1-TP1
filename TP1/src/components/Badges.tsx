
export default function Badges() {
    return (
        <div className="mt-4 grid grid-cols-2 gap-3 text-xs text-slate-600">
        {[
            "Compatible con Wompi/PSE",
            "Integración con Alegra/Siigo",
            "TLS/SSL y auditoría",
            "API & Webhooks",
            ].map((b) => (
                <div key={b} className="px-3 py-2 rounded-xl border bg-white/70 backdrop-blur">
                    {b}
                </div>
            ))}
        </div>
    );
}
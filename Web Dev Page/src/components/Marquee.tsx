const words = [
    'Web Development', '·', 'UI/UX Design', '·', 'E-Commerce', '·',
    'Web Apps', '·', 'Performance', '·', 'Branding', '·',
    'Web Development', '·', 'UI/UX Design', '·', 'E-Commerce', '·',
    'Web Apps', '·', 'Performance', '·', 'Branding', '·',
];

export default function Marquee() {
    return (
        <div className="py-5 border-y border-cream/10 overflow-hidden bg-inkMid">
            <div className="marquee-track">
                {words.map((w, i) => (
                    <span
                        key={i}
                        className={`px-5 text-sm font-semibold uppercase tracking-widest whitespace-nowrap ${w === '·' ? 'text-accent text-lg' : 'text-cream/50'
                            }`}
                    >
                        {w}
                    </span>
                ))}
                {/* Duplicate for seamless loop */}
                {words.map((w, i) => (
                    <span
                        key={`dup-${i}`}
                        className={`px-5 text-sm font-semibold uppercase tracking-widest whitespace-nowrap ${w === '·' ? 'text-accent text-lg' : 'text-cream/50'
                            }`}
                    >
                        {w}
                    </span>
                ))}
            </div>
        </div>
    );
}

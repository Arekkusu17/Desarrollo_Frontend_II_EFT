const colors = ['#205941', '#bc5127', '#275161', '#652d37', '#be7841', '#2a374e'];
export function Cover({ book }) {
    const seed = [...book.id].reduce((sum, char) => sum + char.charCodeAt(0), 0);
    const variant = ['soledad', 'dune', 'hobbit', 'orient', 'espiritus', '1984'].indexOf(book.id);
    const style = variant < 0 ? seed % colors.length : variant;
    return (
        <div className="cover" style={{ backgroundColor: colors[style] }} aria-hidden="true">
            <span>{book.title}</span>
            <svg viewBox="0 0 100 76" fill="#ffda88">
                <circle cx={style % 2 ? 62 : 43} cy="29" r={style % 2 ? 24 : 16} />
                {style % 3 === 0 ? (
                    <g fill="#90b592">
                        {[0, 22, 48, 71, 92].map((x, i) => (
                            <path
                                key={x}
                                transform={`translate(${x},76) rotate(${i * 24 - 48})`}
                                d="M0 0Q-28 -19 -3 -58Q17 -22 0 0"
                            />
                        ))}
                    </g>
                ) : style % 3 === 1 ? (
                    <path fill="#f4af62" d="M0 40Q18 21 57 45T100 33V76H0Z" />
                ) : (
                    <path fill="#8fb5ae" d="M0 57L37 9L59 42L75 21L100 53V76H0Z" />
                )}
                <path fill="#101f25" opacity=".76" d="M0 48Q24 66 56 49T100 48V76H0Z" />
            </svg>
            <small>{book.author}</small>
        </div>
    );
}

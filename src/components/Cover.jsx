export function Cover({ book }) {
    return (
        <img
            className="cover"
            src={`./covers/${book.id}.webp`}
            alt=""
            width="106"
            height="158"
            decoding="async"
        />
    );
}

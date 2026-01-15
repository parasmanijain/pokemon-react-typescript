import type { IPokemonDetail } from ".";

export const PokemonComponent = ({
    name,
    height,
    weight,
    base_experience,
    abilities,
    types,
    stats,
    moves,
    sprites,
}: IPokemonDetail) => {
    return (
        <div className="overflow-x-auto">
            <h2 className="font-bold text-2xl mb-4">{name}</h2>

            {/* Basic Info Table */}
            <table className="min-w-full border border-gray-200 rounded-lg mb-4">
                <tbody>
                    <tr className="border-b">
                        <td className="px-4 py-2 font-semibold">Height</td>
                        <td className="px-4 py-2">{height}</td>
                    </tr>
                    <tr className="border-b">
                        <td className="px-4 py-2 font-semibold">Weight</td>
                        <td className="px-4 py-2">{weight}</td>
                    </tr>
                    <tr className="border-b">
                        <td className="px-4 py-2 font-semibold">Base Experience</td>
                        <td className="px-4 py-2">{base_experience}</td>
                    </tr>
                    <tr className="border-b">
                        <td className="px-4 py-2 font-semibold">Types</td>
                        <td className="px-4 py-2">{types.map((t) => t.type.name).join(", ")}</td>
                    </tr>
                    <tr className="border-b">
                        <td className="px-4 py-2 font-semibold">Abilities</td>
                        <td className="px-4 py-2">
                            {abilities
                                .map((a) => a.ability.name + (a.is_hidden ? " (hidden)" : ""))
                                .join(", ")}
                        </td>
                    </tr>
                </tbody>
            </table>

            {/* Stats Table */}
            <table className="min-w-full border border-gray-200 rounded-lg mb-4">
                <thead className="bg-gray-100">
                    <tr>
                        <th className="px-4 py-2 text-left">Stat</th>
                        <th className="px-4 py-2 text-left">Value</th>
                    </tr>
                </thead>
                <tbody>
                    {stats.map((s) => (
                        <tr key={s.stat.name} className="border-b">
                            <td className="px-4 py-2">{s.stat.name}</td>
                            <td className="px-4 py-2">{s.base_stat}</td>
                        </tr>
                    ))}
                </tbody>
            </table>

            {/* Moves Table (first 10) */}
            <table className="min-w-full border border-gray-200 rounded-lg mb-4">
                <thead className="bg-gray-100">
                    <tr>
                        <th className="px-4 py-2 text-left">Moves (first 10)</th>
                    </tr>
                </thead>
                <tbody>
                    {moves.slice(0, 10).map((m) => (
                        <tr key={m.move.name} className="border-b">
                            <td className="px-4 py-2">{m.move.name}</td>
                        </tr>
                    ))}
                </tbody>
            </table>

            {/* Sprites */}
            <div className="flex flex-wrap gap-4 mt-2">
                {sprites.front_default && (
                    <div>
                        <p className="text-center">Front</p>
                        <img src={sprites.front_default} alt={`${name} front`} className="w-20" />
                    </div>
                )}
                {sprites.back_default && (
                    <div>
                        <p className="text-center">Back</p>
                        <img src={sprites.back_default} alt={`${name} back`} className="w-20" />
                    </div>
                )}
                {sprites.front_shiny && (
                    <div>
                        <p className="text-center">Front Shiny</p>
                        <img src={sprites.front_shiny} alt={`${name} front shiny`} className="w-20" />
                    </div>
                )}
                {sprites.other?.["official-artwork"]?.front_default && (
                    <div>
                        <p className="text-center">Official Artwork</p>
                        <img
                            src={sprites.other["official-artwork"].front_default}
                            alt={`${name} official artwork`}
                            className="w-32"
                        />
                    </div>
                )}
            </div>
        </div>
    );
};

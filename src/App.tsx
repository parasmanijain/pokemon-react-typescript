import "./App.css";
import { useState, useEffect, useRef } from "react";
import { useFetch } from "./hooks/useFetch";
import { TableComponent, type TableColumn, type TableRow } from "./components/TableComponent";
import { Modal } from "./components/Modal";
import { PokemonComponent } from "./components/Pokemon/PokemonComponent";
import type { IPokemonDetail, IPokemonResponse } from "./components/Pokemon";

type ColumnId = "name" | "url";

function App() {
  const url = "https://pokeapi.co/api/v2/pokemon?limit=50";
  const { data, error, loading } = useFetch<IPokemonResponse>({ url });

  const [selectedRow, setSelectedRow] = useState<TableRow<ColumnId> | null>(null);
  const [pokemonDetail, setPokemonDetail] = useState<IPokemonDetail | null>(null);
  const [detailLoading, setDetailLoading] = useState(false);
  const [detailError, setDetailError] = useState<string | null>(null);
  const modalRef = useRef<HTMLDialogElement>(null);

  const columns: TableColumn<ColumnId>[] = [
    { label: "Name", id: "name" },
    { label: "URL", id: "url" },
  ];

  const rows: TableRow<ColumnId>[] =
    data?.results.map((pokemon) => ({
      id: pokemon.name,
      name: { value: pokemon.name, type: "string" },
      url: { value: pokemon.url, type: "url" },
    })) ?? [];

  // Fetch Pokémon details when a row is clicked
  useEffect(() => {
    if (!selectedRow) return;

    const fetchDetail = async () => {
      try {
        setDetailLoading(true);
        setDetailError(null);
        const response = await fetch(selectedRow.url.value);
        if (!response.ok) throw new Error("Failed to fetch Pokémon details");
        const data: IPokemonDetail = await response.json();
        setPokemonDetail(data);
      } catch (err) {
        setDetailError("Failed to load Pokémon details");
      } finally {
        setDetailLoading(false);
      }
    };

    fetchDetail();
  }, [selectedRow]);

  return (
    <div className="p-8">
      {loading ? <p>Loading Data...</p> : null}
      {error ? <p>Error loading data</p> : null}

      {rows.length > 0 && (
        <TableComponent
          columns={columns}
          rows={rows}
          onRowClick={(row) => setSelectedRow(row)}
        />
      )}

      <Modal
        ref={modalRef}
        isOpen={!!selectedRow}
        onClose={() => setSelectedRow(null)}
        title="Pokemon Details"
        width="w-[70vw]"
        position="center"
      >
        {detailLoading && <p>Loading details...</p>}
        {detailError && <p className="text-red-500">{detailError}</p>}
        {pokemonDetail && (
          <PokemonComponent {...pokemonDetail} />
        )}
      </Modal>
    </div>
  );
}

export default App;

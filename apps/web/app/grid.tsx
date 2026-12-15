import { AgGridReact } from "ag-grid-react";
import { AllCommunityModule, ModuleRegistry } from "ag-grid-community";
import { assets } from "./model";
import { useState } from "react";
ModuleRegistry.registerModules([AllCommunityModule]);
export default function Grid() {
  const [search, set] = useState("");
  const [initial] = useState(
    () => JSON.parse(localStorage.gridState || "null") ?? undefined,
  );
  return (
    <>
      <div className="tools">
        <input
          type="search"
          placeholder="Search district or ID"
          value={search}
          onChange={(e) => set(e.target.value)}
        />
        <button
          onClick={() => {
            delete localStorage.gridState;
            location.reload();
          }}
        >
          Reset grid
        </button>
      </div>
      <div style={{ height: 480 }}>
        <AgGridReact
          rowData={assets}
          initialState={initial}
          onStateUpdated={({ state }) => {
            localStorage.gridState = JSON.stringify({
              columnOrder: state.columnOrder,
              sort: state.sort,
              columnSizing: state.columnSizing,
            });
          }}
          quickFilterText={search}
          pagination
          paginationPageSize={20}
          defaultColDef={{ filter: true, flex: 1, minWidth: 115 }}
          columnDefs={[
            { field: "asset" },
            { field: "district" },
            { field: "risk" },
          ]}
        />
      </div>
    </>
  );
}

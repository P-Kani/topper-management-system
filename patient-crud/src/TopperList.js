import React, { useMemo, useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  getFilteredRowModel,
  flexRender
} from "@tanstack/react-table";

function TopperList() {
  const navigate = useNavigate();

  const [toppers, setToppers] = useState([]);
  const [sorting, setSorting] = useState([]);
  const [globalFilter, setGlobalFilter] = useState("");

  // ✅ Fetch Data from Backend
  useEffect(() => {
    axios
      .get("http://localhost:8080/toppers")
      .then((response) => {
        setToppers(response.data);
      })
      .catch((error) => {
        console.error("Error fetching data:", error);
      });
  }, []);

  // ✅ Delete (frontend only)
  const handleDelete = (row) => {
    const updatedList = toppers.filter((item) => item.id !== row.original.id);
    setToppers(updatedList);
  };

  // ✅ Table Columns
  const columns = useMemo(
    () => [
      {
        header: "S.No",
        cell: (info) => info.row.index + 1
      },
      {
        accessorKey: "name",
        header: "Name"
      },
      {
        accessorKey: "email",
        header: "Email"
      },
      {
        header: "Edit",
        cell: (info) => (
          <button
            className="edit-btn"
            onClick={() =>
              navigate("/add", {
                state: {
                  topper: info.row.original
                }
              })
            }
          >
            Edit
          </button>
        )
      },
      {
        header: "Delete",
        cell: (info) => (
          <button
            className="delete-btn"
            onClick={() => handleDelete(info)}
          >
            Delete
          </button>
        )
      }
    ],
    [navigate, toppers]
  );

  // ✅ React Table Setup
  const table = useReactTable({
    data: toppers,
    columns,
    state: { sorting, globalFilter },
    onSortingChange: setSorting,
    onGlobalFilterChange: setGlobalFilter,
    globalFilterFn: "includesString",
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel()
  });

  return (
    <div className="container">
      {/* Header */}
      <div className="header-row">
        <h2>Topper List</h2>
        <button className="add-btn" onClick={() => navigate("/add")}>
          + Add New Topper
        </button>
      </div>

      {/* Search */}
      <div className="search-row">
        <input
          type="text"
          placeholder="Search toppers..."
          value={globalFilter ?? ""}
          onChange={(e) => setGlobalFilter(e.target.value)}
          className="search-input"
        />
      </div>

      {/* Table */}
      <div className="table-wrapper">
        <table>
          <thead>
            {table.getHeaderGroups().map((headerGroup) => (
              <tr key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <th
                    key={header.id}
                    onClick={header.column.getToggleSortingHandler()}
                    style={{ cursor: "pointer" }}
                  >
                    {flexRender(
                      header.column.columnDef.header,
                      header.getContext()
                    )}
                    {header.column.getIsSorted()
                      ? header.column.getIsSorted() === "asc"
                        ? " 🔼"
                        : " 🔽"
                      : ""}
                  </th>
                ))}
              </tr>
            ))}
          </thead>

          <tbody>
            {table.getRowModel().rows.length > 0 ? (
              table.getRowModel().rows.map((row) => (
                <tr key={row.id}>
                  {row.getVisibleCells().map((cell) => (
                    <td key={cell.id}>
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext()
                      )}
                    </td>
                  ))}
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" style={{ textAlign: "center" }}>
                  No Data Found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default TopperList;

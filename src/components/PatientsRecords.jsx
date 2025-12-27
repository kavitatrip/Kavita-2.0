import React, { useEffect, useState } from "react";
import medical_records from "../utilities/constant/medicalRecords";
import { DataGrid } from "@mui/x-data-grid";

const PatientsRecords = () => {
  const [medicalData, setMedicalRecords] = useState([]);
  const [rowsData, setRowsData] = useState([]);
  const [searchDropdown, setSearchDropdown] = useState([]);
  const [dropdownValue, setDropdownValue] = useState("");

  const columns = [
    { field: "serial", headerName: "SL", flex: 1 },
    { field: "date", headerName: "Date", flex: 1 },
    { field: "diagonsis", headerName: "Diagonsis", flex: 1 },
    { field: "weight", headerName: "Weight", flex: 1 },
    { field: "doctor", headerName: "Doctor", flex: 1 },
  ];

  useEffect(() => {
    const rows = medical_records.flatMap((record) =>
      record.data.map((item) => ({
        id: item.id,
        serial: item.id,
        date: new Date(item.timestamp).toLocaleDateString(),
        diagonsis: item.diagnosis.name,
        weight: item.meta.weight,
        doctor: item.doctor.name,
        userName: item.userName,
      }))
    );
    setRowsData(rows);
    setMedicalRecords(rows);

    const uniqueRecords = [...new Set(rows.map((user) => user.userName))];
    setSearchDropdown(uniqueRecords);
  }, []);

  useEffect(() => {
    if (!dropdownValue) {
      setMedicalRecords(rowsData);
    } else {
      const filteredRows = rowsData.filter(
        (row) => row.userName === dropdownValue
      );
      setMedicalRecords(filteredRows);
    }
  }, [dropdownValue, rowsData]);

  return (
    <div>
      PatientsRecords
      <div>
        <select
          value={dropdownValue}
          onChange={(e) => setDropdownValue(e.target.value)}
        >
          {searchDropdown.map((user) => (
            <option key={user} value={user}>
              {user}
            </option>
          ))}
        </select>
      </div>
      <DataGrid rows={medicalData} columns={columns}></DataGrid>
    </div>
  );
};

export default PatientsRecords;

function TableItem ({ nama, nilai_pekanan, nilai_bulanan, nilai_akhir, kehadiran }) {
  const status = nilai_akhir >= 75 && kehadiran >= 85 ? "lulus" : "remedial"

  return (
    
    <tr>
      <td>{nama}</td>
      <td>{nilai_pekanan}</td>
      <td>{nilai_bulanan}</td>
      <td>{nilai_akhir}</td>
      <td>{kehadiran}</td>
      <td>{status}</td>
    </tr>
   
  )
}

export default TableItem

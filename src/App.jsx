import { useState, useEffect } from 'react'
import './App.css'

function App() {
  // 1. State data mahasiswa (array of objects)
  const [students] = useState([
    {
      nim: '2301001',
      nama: 'Andi Saputra',
      noHp: '081234567801',
      email: 'andi@mail.com',
      alamat: 'Surabaya',
      prodi: 'Informatika',
      tahunMasuk: 2023,
    },
    {
      nim: '2301002',
      nama: 'Budi Santoso',
      noHp: '081234567802',
      email: 'budi@mail.com',
      alamat: 'Malang',
      prodi: 'Sistem Informasi',
      tahunMasuk: 2023,
    },
    {
      nim: '2301003',
      nama: 'Citra Amelia',
      noHp: '081234567803',
      email: 'citra@mail.com',
      alamat: 'Lumajang',
      prodi: 'Informatika',
      tahunMasuk: 2023,
    },
    {
      nim: '2401001',
      nama: 'Dinda Putri',
      noHp: '081234567804',
      email: 'dinda@mail.com',
      alamat: 'Jember',
      prodi: 'Manajemen',
      tahunMasuk: 2024,
    },
    {
      nim: '2401002',
      nama: 'Eko Pratama',
      noHp: '081234567805',
      email: 'eko@mail.com',
      alamat: 'Kediri',
      prodi: 'Informatika',
      tahunMasuk: 2024,
    },
  ])

  // 2. State untuk jam digital (Live Clock)
  const [currentTime, setCurrentTime] = useState(new Date())

  // 3. useEffect untuk memperbarui waktu tiap 1 detik + cleanup
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date())
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  const formattedDate = currentTime.toLocaleDateString('id-ID', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })

  const formattedTime = currentTime.toLocaleTimeString('id-ID', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  })

  return (
    <div className="container">
      {/* Header & Subheader */}
      <header className="header">
        <h1>Student Management</h1>
        <p>Daftar Data Mahasiswa</p>
      </header>

      {/* Informasi Jumlah Mahasiswa & Jam Digital */}
      <div className="info-bar">
        <div>
          <span>Jumlah Mahasiswa:</span>
          <span className="badge">{students.length} Orang</span>
        </div>

        <div className="clock-box">
          <span>{formattedDate}</span> | <span>{formattedTime}</span>
        </div>
      </div>

      {/* Tabel Data Mahasiswa dengan .map() */}
      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>NIM</th>
              <th>Nama Mahasiswa</th>
              <th>No. HP</th>
              <th>Email</th>
              <th>Alamat</th>
              <th>Program Studi</th>
              <th>Tahun Masuk</th>
            </tr>
          </thead>
          <tbody>
            {students.map((student) => (
              <tr key={student.nim}>
                <td>{student.nim}</td>
                <td>{student.nama}</td>
                <td>{student.noHp}</td>
                <td>
                  <a href={`mailto:${student.email}`}>{student.email}</a>
                </td>
                <td>{student.alamat}</td>
                <td>{student.prodi}</td>
                <td>{student.tahunMasuk}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default App
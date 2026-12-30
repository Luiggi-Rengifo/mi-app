import { useEffect, useState } from 'react'

const API = `http://${window.location.hostname}:8081/usuarios.php`
const vacio = { nombre: '', correo: '' }

export default function App() {
  const [usuarios, setUsuarios] = useState([])
  const [form, setForm] = useState(vacio)
  const [id, setId] = useState(null)
  const [error, setError] = useState('')

  async function pedir(url, opciones) {
    const res = await fetch(url, opciones)
    const datos = await res.json()
    if (!res.ok) throw new Error(datos.error)
    return datos
  }

  const listar = () =>
    pedir(API).then(setUsuarios).catch(e => setError(e.message))

  useEffect(() => { listar() }, [])

  function cancelar() {
    setForm(vacio)
    setId(null)
    setError('')
  }

  async function guardar(e) {
    e.preventDefault()
    try {
      await pedir(id ? `${API}?id=${id}` : API, {
        method: id ? 'PUT' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      cancelar()
      listar()
    } catch (e) {
      setError(e.message)
    }
  }

  function editar(u) {
    setId(u.id)
    setForm({ nombre: u.nombre, correo: u.correo })
    setError('')
  }

  async function eliminar(u) {
    if (!window.confirm(`¿Eliminar a ${u.nombre}?`)) return
    try {
      await pedir(`${API}?id=${u.id}`, { method: 'DELETE' })
      cancelar()
      listar()
    } catch (e) {
      setError(e.message)
    }
  }

  return (
    <main>
      <h1>Usuarios</h1>

      <form onSubmit={guardar}>
        <input placeholder="Nombre" required value={form.nombre}
          onChange={e => setForm({ ...form, nombre: e.target.value })} />
        <input type="email" placeholder="Correo" required value={form.correo}
          onChange={e => setForm({ ...form, correo: e.target.value })} />
        <button>{id ? 'Actualizar' : 'Registrar'}</button>
        {id && <button type="button" onClick={cancelar}>Cancelar</button>}
      </form>

      {error && <p className="error">{error}</p>}

      <table>
        <thead>
          <tr><th>ID</th><th>Nombre</th><th>Correo</th><th>Acciones</th></tr>
        </thead>
        <tbody>
          {usuarios.map(u => (
            <tr key={u.id}>
              <td>{u.id}</td>
              <td>{u.nombre}</td>
              <td>{u.correo}</td>
              <td>
                <button onClick={() => editar(u)}>Editar</button>
                <button onClick={() => eliminar(u)}>Eliminar</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  )
}
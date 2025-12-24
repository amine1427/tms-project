import { useEffect, useMemo, useState } from 'react';
import { api } from '../services/api';
import { endpoints } from '../config/endpoints';
import StatusPill from '../components/StatusPill';

const emptyForm = { description: '', driverId: '', vehicleId: '' };

export default function Missions() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState('');

  const canSubmit = useMemo(() =>
    form.description.trim() && String(form.driverId).trim() && String(form.vehicleId).trim()
  , [form]);

  async function refresh() {
    setErr('');
    setLoading(true);
    try {
      const { data } = await api.get(endpoints.missions);
      setItems(Array.isArray(data) ? data : []);
    } catch (e) {
      setErr(`Impossible de charger les missions. Vérifie Gateway/Routes. (${e?.message || e})`);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { refresh(); }, []);

  async function create() {
    setErr('');
    try {
      await api.post(endpoints.missions, {
        description: form.description,
        driverId: Number(form.driverId),
        vehicleId: Number(form.vehicleId),
      });
      setForm(emptyForm);
      await refresh();
    } catch (e) {
      setErr(`Création échouée. (${e?.response?.status || ''} ${e?.message || e})`);
    }
  }

  async function remove(id) {
    if (!confirm('Supprimer cette mission ?')) return;
    setErr('');
    try {
      await api.delete(`${endpoints.missions}/${id}`);
      await refresh();
    } catch (e) {
      setErr(`Suppression échouée. (${e?.response?.status || ''} ${e?.message || e})`);
    }
  }

  return (
    <div className="card">
      <div className="row" style={{alignItems: 'center', justifyContent: 'space-between'}}>
        <h2 style={{margin: 0}}>Missions (Fleet)</h2>
        <button className="btn" onClick={refresh} disabled={loading}>
          {loading ? 'Chargement…' : 'Rafraîchir'}
        </button>
      </div>

      {err && <p className="error">{err}</p>}

      <div className="card" style={{marginTop: 14}}>
        <h3 style={{marginTop: 0}}>Créer une mission</h3>
        <div className="row">
          <input
            style={{flex: 2, minWidth: 220}}
            placeholder="Description"
            value={form.description}
            onChange={(e) => setForm(f => ({...f, description: e.target.value}))}
          />
          <input
            style={{flex: 1, minWidth: 140}}
            placeholder="Driver ID"
            value={form.driverId}
            onChange={(e) => setForm(f => ({...f, driverId: e.target.value}))}
          />
          <input
            style={{flex: 1, minWidth: 140}}
            placeholder="Vehicle ID"
            value={form.vehicleId}
            onChange={(e) => setForm(f => ({...f, vehicleId: e.target.value}))}
          />
          <button className="btn primary" onClick={create} disabled={!canSubmit}>
            Ajouter
          </button>
        </div>
        <p className="small" style={{marginBottom: 0}}>
          Endpoint: <code>{endpoints.missions}</code>
        </p>
      </div>

      <div style={{marginTop: 14, overflowX: 'auto'}}>
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Description</th>
              <th>Driver</th>
              <th>Vehicle</th>
              <th>Status</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {items.map(m => (
              <tr key={m.id}>
                <td>{m.id}</td>
                <td>{m.description}</td>
                <td>{m.driverId}</td>
                <td>{m.vehicleId}</td>
                <td><StatusPill value={m.status} /></td>
                <td style={{textAlign: 'right'}}>
                  <button className="btn danger" onClick={() => remove(m.id)}>Supprimer</button>
                </td>
              </tr>
            ))}
            {!items.length && !loading && (
              <tr><td colSpan="6" className="small">Aucune mission.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

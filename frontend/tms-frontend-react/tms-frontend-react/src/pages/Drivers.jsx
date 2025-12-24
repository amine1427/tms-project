import { useEffect, useMemo, useState } from "react";
import axios from "axios";

const API_URL = "/api/transport/drivers";

export default function Drivers() {
  const [drivers, setDrivers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    id: null,
    name: "",
    phone: "",
    licenseNumber: "",
  });
  const [isEditing, setIsEditing] = useState(false);

  const styles = useMemo(
      () => ({
        page: {
          maxWidth: 980,
          margin: "0 auto",
          padding: "24px 20px 60px",
        },
        headerRow: {
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 12,
          marginBottom: 14,
        },
        title: {
          fontSize: 26,
          fontWeight: 700,
          margin: 0,
        },
        card: {
          borderRadius: 14,
          padding: 18,
          background: "rgba(255,255,255,0.04)",
          border: "1px solid rgba(255,255,255,0.08)",
          boxShadow: "0 10px 30px rgba(0,0,0,0.25)",
        },
        sub: {
          marginTop: 6,
          opacity: 0.75,
          fontSize: 13,
        },
        btn: {
          borderRadius: 10,
          padding: "8px 12px",
          border: "1px solid rgba(255,255,255,0.12)",
          background: "rgba(255,255,255,0.06)",
          color: "white",
          cursor: "pointer",
          fontWeight: 600,
        },
        btnPrimary: {
          borderRadius: 10,
          padding: "8px 12px",
          border: "1px solid rgba(99,102,241,0.6)",
          background: "rgba(99,102,241,0.55)",
          color: "white",
          cursor: "pointer",
          fontWeight: 700,
        },
        btnDanger: {
          borderRadius: 10,
          padding: "6px 10px",
          border: "1px solid rgba(239,68,68,0.45)",
          background: "rgba(239,68,68,0.18)",
          color: "white",
          cursor: "pointer",
          fontWeight: 700,
        },
        btnIcon: {
          borderRadius: 10,
          padding: "6px 10px",
          border: "1px solid rgba(255,255,255,0.12)",
          background: "rgba(255,255,255,0.06)",
          color: "white",
          cursor: "pointer",
          fontWeight: 700,
        },
        formGrid: {
          display: "grid",
          gridTemplateColumns: "1.2fr 1fr 1fr auto auto",
          gap: 10,
          alignItems: "center",
          marginTop: 14,
        },
        input: {
          width: "100%",
          borderRadius: 10,
          padding: "10px 12px",
          border: "1px solid rgba(255,255,255,0.12)",
          background: "rgba(0,0,0,0.25)",
          color: "white",
          outline: "none",
        },
        hint: {
          marginTop: 10,
          fontSize: 12,
          opacity: 0.75,
        },
        tableWrap: {
          marginTop: 16,
          overflowX: "auto",
          borderRadius: 12,
          border: "1px solid rgba(255,255,255,0.08)",
        },
        table: {
          width: "100%",
          borderCollapse: "collapse",
          minWidth: 720,
          background: "rgba(0,0,0,0.12)",
        },
        th: {
          textAlign: "left",
          padding: "12px 12px",
          fontSize: 13,
          opacity: 0.85,
          borderBottom: "1px solid rgba(255,255,255,0.08)",
          whiteSpace: "nowrap",
        },
        td: {
          padding: "12px 12px",
          borderBottom: "1px solid rgba(255,255,255,0.06)",
          verticalAlign: "middle",
        },
        actions: {
          display: "flex",
          gap: 8,
        },
        badge: {
          display: "inline-flex",
          padding: "4px 10px",
          borderRadius: 999,
          border: "1px solid rgba(255,255,255,0.12)",
          background: "rgba(255,255,255,0.06)",
          fontSize: 12,
          opacity: 0.9,
        },
        error: {
          marginTop: 12,
          padding: 12,
          borderRadius: 12,
          border: "1px solid rgba(239,68,68,0.35)",
          background: "rgba(239,68,68,0.12)",
          color: "white",
          fontSize: 13,
        },
      }),
      []
  );

  const loadDrivers = async () => {
    setError("");
    setLoading(true);
    try {
      const res = await axios.get(API_URL);
      setDrivers(res.data || []);
    } catch (e) {
      setError(
          "Impossible de charger les drivers. Vérifie la Gateway (/api) et la route /transport/drivers."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDrivers();
  }, []);

  const resetForm = () => {
    setForm({ id: null, name: "", phone: "", licenseNumber: "" });
    setIsEditing(false);
  };

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      if (isEditing) {
        await axios.put(`${API_URL}/${form.id}`, form);
      } else {
        await axios.post(API_URL, form);
      }
      resetForm();
      loadDrivers();
    } catch (e2) {
      setError("Échec de l’opération. Vérifie que le transport-service est démarré.");
    }
  };

  const handleEdit = (d) => {
    setForm({
      id: d.id,
      name: d.name ?? "",
      phone: d.phone ?? "",
      licenseNumber: d.licenseNumber ?? "",
    });
    setIsEditing(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id) => {
    setError("");
    if (!window.confirm("Supprimer ce driver ?")) return;
    try {
      await axios.delete(`${API_URL}/${id}`);
      loadDrivers();
    } catch (e) {
      setError("Suppression impossible. Vérifie la Gateway et le transport-service.");
    }
  };

  return (
      <div style={styles.page}>
        <div style={styles.card}>
          <div style={styles.headerRow}>
            <div>
              <h2 style={styles.title}>Drivers (Transport)</h2>
              <div style={styles.sub}>Connecté via : <span style={styles.badge}>{API_URL}</span></div>
            </div>

            <button style={styles.btn} onClick={loadDrivers}>
              {loading ? "Chargement..." : "Rafraîchir"}
            </button>
          </div>

          <div style={{ marginTop: 8, opacity: 0.9, fontWeight: 700 }}>
            {isEditing ? "Modifier un driver" : "Créer un driver"}
          </div>

          <form onSubmit={handleSubmit} style={styles.formGrid}>
            <input
                style={styles.input}
                name="name"
                placeholder="Nom"
                value={form.name}
                onChange={handleChange}
                required
            />
            <input
                style={styles.input}
                name="phone"
                placeholder="Téléphone"
                value={form.phone}
                onChange={handleChange}
                required
            />
            <input
                style={styles.input}
                name="licenseNumber"
                placeholder="Permis (Licence)"
                value={form.licenseNumber}
                onChange={handleChange}
                required
            />

            <button type="submit" style={styles.btnPrimary}>
              {isEditing ? "Enregistrer" : "Ajouter"}
            </button>

            {isEditing && (
                <button type="button" style={styles.btn} onClick={resetForm}>
                  Annuler
                </button>
            )}
          </form>

          <div style={styles.hint}>
            Astuce : l’ID est généré côté backend. Les missions référencent le driver via <b>driverId</b>.
          </div>

          {error && <div style={styles.error}>{error}</div>}

          <div style={styles.tableWrap}>
            <table style={styles.table}>
              <thead>
              <tr>
                <th style={styles.th}>ID</th>
                <th style={styles.th}>Nom</th>
                <th style={styles.th}>Téléphone</th>
                <th style={styles.th}>Permis</th>
                <th style={styles.th}>Actions</th>
              </tr>
              </thead>
              <tbody>
              {drivers.length === 0 ? (
                  <tr>
                    <td style={styles.td} colSpan={5}>
                      {loading ? "Chargement..." : "Aucun driver."}
                    </td>
                  </tr>
              ) : (
                  drivers.map((d) => (
                      <tr key={d.id}>
                        <td style={styles.td}>{d.id}</td>
                        <td style={styles.td}>{d.name}</td>
                        <td style={styles.td}>{d.phone}</td>
                        <td style={styles.td}>{d.licenseNumber}</td>
                        <td style={styles.td}>
                          <div style={styles.actions}>
                            <button style={styles.btnIcon} onClick={() => handleEdit(d)} title="Modifier">
                              ✏️
                            </button>
                            <button
                                style={styles.btnDanger}
                                onClick={() => handleDelete(d.id)}
                                title="Supprimer"
                            >
                              🗑️
                            </button>
                          </div>
                        </td>
                      </tr>
                  ))
              )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
  );
}

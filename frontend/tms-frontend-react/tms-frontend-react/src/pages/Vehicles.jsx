import { useEffect, useMemo, useState } from "react";
import axios from "axios";

const API_URL = "/api/transport/vehicles";

export default function Vehicles() {
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    id: null,
    plateNumber: "",
    type: "",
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
          gridTemplateColumns: "1fr 1fr auto auto",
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
          minWidth: 640,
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

  const loadVehicles = async () => {
    setError("");
    setLoading(true);
    try {
      const res = await axios.get(API_URL);
      setVehicles(res.data || []);
    } catch (e) {
      setError(
          "Impossible de charger les véhicules. Vérifie la Gateway (/api) et la route /transport/vehicles."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadVehicles();
  }, []);

  const resetForm = () => {
    setForm({ id: null, plateNumber: "", type: "" });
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
      loadVehicles();
    } catch (e2) {
      setError("Échec de l’opération. Vérifie que le transport-service est démarré.");
    }
  };

  const handleEdit = (v) => {
    setForm({
      id: v.id,
      plateNumber: v.plateNumber ?? "",
      type: v.type ?? "",
    });
    setIsEditing(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id) => {
    setError("");
    if (!window.confirm("Supprimer ce véhicule ?")) return;
    try {
      await axios.delete(`${API_URL}/${id}`);
      loadVehicles();
    } catch (e) {
      setError("Suppression impossible. Vérifie la Gateway et le transport-service.");
    }
  };

  return (
      <div style={styles.page}>
        <div style={styles.card}>
          <div style={styles.headerRow}>
            <div>
              <h2 style={styles.title}>Vehicles (Transport)</h2>
              <div style={styles.sub}>Connecté via : <span style={styles.badge}>{API_URL}</span></div>
            </div>

            <button style={styles.btn} onClick={loadVehicles}>
              {loading ? "Chargement..." : "Rafraîchir"}
            </button>
          </div>

          <div style={{ marginTop: 8, opacity: 0.9, fontWeight: 700 }}>
            {isEditing ? "Modifier un véhicule" : "Créer un véhicule"}
          </div>

          <form onSubmit={handleSubmit} style={styles.formGrid}>
            <input
                style={styles.input}
                name="plateNumber"
                placeholder="Immatriculation (plateNumber)"
                value={form.plateNumber}
                onChange={handleChange}
                required
            />
            <input
                style={styles.input}
                name="type"
                placeholder='Type (ex: "Camion", "Fourgon", "Moto")'
                value={form.type}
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
            Astuce : les missions référencent le véhicule via <b>vehicleId</b> (ID du véhicule).
          </div>

          {error && <div style={styles.error}>{error}</div>}

          <div style={styles.tableWrap}>
            <table style={styles.table}>
              <thead>
              <tr>
                <th style={styles.th}>ID</th>
                <th style={styles.th}>Immatriculation</th>
                <th style={styles.th}>Type</th>
                <th style={styles.th}>Actions</th>
              </tr>
              </thead>
              <tbody>
              {vehicles.length === 0 ? (
                  <tr>
                    <td style={styles.td} colSpan={4}>
                      {loading ? "Chargement..." : "Aucun véhicule."}
                    </td>
                  </tr>
              ) : (
                  vehicles.map((v) => (
                      <tr key={v.id}>
                        <td style={styles.td}>{v.id}</td>
                        <td style={styles.td}>{v.plateNumber}</td>
                        <td style={styles.td}>{v.type}</td>
                        <td style={styles.td}>
                          <div style={styles.actions}>
                            <button style={styles.btnIcon} onClick={() => handleEdit(v)} title="Modifier">
                              ✏️
                            </button>
                            <button
                                style={styles.btnDanger}
                                onClick={() => handleDelete(v.id)}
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

import { useEffect, useState } from "react";
import { createTicket, updateTicket } from "../services/ticketService";

const TicketModal = ({
  isOpen,
  onClose,
  onSuccess,
  ticket = null,
  creatorId = 1,
}) => {
  const isEdit = !!ticket;

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    priority: "moyenne",
    status: "ouvert",
  });

  const [loading, setLoading] = useState(false);
  

  useEffect(() => {
    if (ticket) {
      setFormData({
        title: ticket.title || "",
        description: ticket.description || "",
        priority: ticket.priority || "moyenne",
        status: ticket.status || "ouvert",
      });
    } else {
      setFormData({
        title: "",
        description: "",
        priority: "moyenne",
        status: "ouvert",
      });
    }
  }, [ticket]);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      if (isEdit) {
        await updateTicket(ticket.id, formData);
      } else {
        await createTicket({
          ...formData,
          creatorId,
        });
      }

      onSuccess?.();
      onClose();
    } catch (err) {
      alert(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay">

      <div className="modal">

        <h2>
          {isEdit ? "Modifier un ticket" : "Nouveau ticket"}
        </h2>

        <form onSubmit={handleSubmit}>

          <label>Titre</label>

          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            required
          />

          <label>Description</label>

          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            required
          />

          <label>Priorité</label>

          <select
            name="priority"
            value={formData.priority}
            onChange={handleChange}
          >
            <option value="basse">Basse</option>
            <option value="moyenne">Moyenne</option>
            <option value="haute">Haute</option>
            <option value="critique">Critique</option>
          </select>

          {isEdit && (
            <>
              <label>Statut</label>

              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
              >
                <option value="ouvert">Ouvert</option>
                <option value="en_cours">En cours</option>
                <option value="resolu">Résolu</option>
                <option value="ferme">Fermé</option>
              </select>
            </>
          )}

          <div className="modal-footer">

            <button
              type="button"
              className="btn-cancel"
              onClick={onClose}
            >
              Annuler
            </button>

            <button
              type="submit"
              className="btn-save"
              disabled={loading}
            >
              {loading
                ? "Enregistrement..."
                : isEdit
                ? "Modifier"
                : "Créer"}
            </button>

          </div>

        </form>

      </div>

    </div>
  );
};

export default TicketModal;
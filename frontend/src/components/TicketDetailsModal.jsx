import React from "react";

const TicketDetailsModal = ({
  isOpen,
  ticket,
  onClose,
}) => {

  if (!isOpen || !ticket) return null;

  const formatDate = (date) => {
    if (!date) return "-";

    return new Date(date).toLocaleDateString("fr-FR", {
      day: "2-digit",
      month: "long",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (

    <div className="modal-overlay">

      <div className="modal details-modal">

        <div className="modal-header">

          <h2>

            Ticket #{ticket.id}

          </h2>

          <button
            className="modal-close"
            onClick={onClose}
          >
            ✕
          </button>

        </div>

        <div className="details-content">

          <div className="details-group">

            <label>Titre</label>

            <p>{ticket.title}</p>

          </div>

          <div className="details-group">

            <label>Description</label>

            <p>{ticket.description}</p>

          </div>

          <div className="details-grid">

            <div className="details-group">

              <label>Priorité</label>

              <span className={`priority-badge priority-${ticket.priority}`}>
                {ticket.priority}
              </span>

            </div>

            <div className="details-group">

              <label>Statut</label>

              <span className={`status-badge status-${ticket.status}`}>
                {ticket.status}
              </span>

            </div>

          </div>

          <div className="details-grid">

            <div className="details-group">

              <label>Créateur</label>

              <p>

                {ticket.creatorName ??
                  ticket.creator?.name ??
                  "Non renseigné"}

              </p>

            </div>

            <div className="details-group">

              <label>Technicien</label>

              <p>

                {ticket.assigneeName ??
                  ticket.assignee?.name ??
                  "Non assigné"}

              </p>

            </div>

          </div>

          <div className="details-grid">

            <div className="details-group">

              <label>Créé le</label>

              <p>{formatDate(ticket.createdAt)}</p>

            </div>

            <div className="details-group">

              <label>Dernière mise à jour</label>

              <p>{formatDate(ticket.updatedAt)}</p>

            </div>

          </div>

        </div>

        <div className="modal-footer">

          <button
            className="btn-save"
            onClick={onClose}
          >
            Fermer
          </button>

        </div>

      </div>

    </div>

  );

};

export default TicketDetailsModal;
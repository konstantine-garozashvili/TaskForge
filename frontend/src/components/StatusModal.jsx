import { useState } from "react";
import { changeTicketStatus } from "../services/ticketService";

const StatusModal = ({
    isOpen,
    ticket,
    onClose,
    onSuccess
}) => {

    const [status, setStatus] = useState(ticket?.status || "ouvert");

    if (!isOpen || !ticket) return null;

    const handleSave = async () => {

        try {

            await changeTicketStatus(ticket.id, status);

            onSuccess?.();

            onClose();

        } catch (error) {

            alert(error.message);

        }

    };

    return (

        <div className="modal-overlay">

            <div className="modal">

                <h2>Changer le statut</h2>

                <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                >

                    <option value="ouvert">Ouvert</option>

                    <option value="en_cours">En cours</option>

                    <option value="resolu">Résolu</option>

                    <option value="ferme">Fermé</option>

                </select>

                <div className="modal-footer">

                    <button
                        className="btn-cancel"
                        onClick={onClose}
                    >
                        Annuler
                    </button>

                    <button
                        className="btn-save"
                        onClick={handleSave}
                    >
                        Enregistrer
                    </button>

                </div>

            </div>

        </div>

    );

};

export default StatusModal;
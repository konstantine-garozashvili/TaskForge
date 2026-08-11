import { useState, useEffect } from "react";
import { assignTicket } from "../services/ticketService";

const AssignModal = ({
    isOpen,
    ticket,
    users,
    onClose,
    onSuccess
}) => {

    const [assigneeId, setAssigneeId] = useState(ticket?.assigneeId ?? "");
    const currentAssigneeId =
    assigneeId === "" ? (ticket?.assigneeId ?? "") : assigneeId;

    if (!isOpen || !ticket) return null;

    const handleAssign = async () => {

        try {

            await assignTicket(ticket.id, assigneeId || null);

            onSuccess();

            onClose();
            console.log("Users :", users);
            console.log("Ticket :", ticket);

        } catch (err) {

            alert(err.message);

        }

    };

    return (

        <div className="modal-overlay">

            <div className="modal">

                <h2>Assigner un technicien</h2>

                <select
                    value={currentAssigneeId}
                    onChange={(e) => setAssigneeId(e.target.value)}
                >

                    <option value="">
                        Aucun technicien
                    </option>

                    {users
                        .filter(user => user.id !== ticket.creatorId)
                        .map(user => (
                            <option
                                key={user.id}
                                value={user.id}
                            >
                                {user.name}
                            </option>
                    ))}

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
                        onClick={handleAssign}
                    >
                        Assigner
                    </button>

                </div>

            </div>

        </div>

    );

};

export default AssignModal;
import { deleteTicket } from "../services/ticketService";

const DeleteModal = ({
    isOpen,
    ticket,
    onClose,
    onSuccess
}) => {

    if (!isOpen || !ticket) return null;

    const handleDelete = async () => {

        try {

            await deleteTicket(ticket.id);

            onSuccess?.();

            onClose();

        } catch (error) {

            alert(error.message);

        }

    };

    return (

        <div className="modal-overlay">

            <div className="modal">

                <h2>Supprimer un ticket</h2>

                <p>

                    Voulez-vous vraiment supprimer le ticket :

                    <br />

                    <strong>{ticket.title}</strong> ?

                </p>

                <div className="modal-footer">

                    <button
                        className="btn-cancel"
                        onClick={onClose}
                    >
                        Annuler
                    </button>

                    <button
                        className="btn-delete"
                        onClick={handleDelete}
                    >
                        Supprimer
                    </button>

                </div>

            </div>

        </div>

    );

};

export default DeleteModal;
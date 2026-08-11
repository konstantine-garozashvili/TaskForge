import TicketRow from "./TicketRow";

const TicketTable = ({ tickets, onView,  onDelete, onEdit,
    onStatus,
    onAssign }) => {

    if (tickets.length === 0) {
        return (
            <div className="empty-state">

                <h3>Aucun ticket trouvé</h3>

                <p>
                    Aucun ticket ne correspond à votre recherche.
                </p>

            </div>
        );
    }

    return (

        <div className="table-container">

            <table className="tickets-table">

                <thead>

                    <tr>

                        <th>ID</th>

                        <th>Titre</th>

                        <th>Statut</th>

                        <th>Priorité</th>

                        <th>Technicien</th>

                        <th>Créé le</th>

                        <th>Actions</th>

                    </tr>

                </thead>

                <tbody>

                    {tickets.map((ticket) => (

                        <TicketRow
                            key={ticket.id}
                            ticket={ticket}
                            onView={onView}
                            onDelete={onDelete}
                            onEdit={onEdit}
                            onStatus={onStatus}
                            onAssign={onAssign}
                        />

                    ))}

                </tbody>

            </table>

        </div>

    );

};

export default TicketTable;
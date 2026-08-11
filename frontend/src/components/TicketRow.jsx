const TicketRow = ({ ticket,onView, onDelete, onEdit,
    onStatus,
    onAssign }) => {

    const formatDate = (date) => {

        if (!date) return "-";

        return new Date(date).toLocaleDateString("fr-FR", {

            day: "2-digit",

            month: "2-digit",

            year: "numeric",

        });

    };

    const getStatusClass = (status) => {

        switch (status) {

            case "ouvert":
                return "status-open";

            case "en_cours":
                return "status-progress";

            case "resolu":
                return "status-resolved";

            case "ferme":
                return "status-closed";

            default:
                return "";

        }

    };

    const getPriorityClass = (priority) => {

        switch (priority) {

            case "basse":
                return "priority-low";

            case "moyenne":
                return "priority-medium";

            case "haute":
                return "priority-high";

            case "critique":
                return "priority-critical";

            default:
                return "";

        }

    };

    return (

        <tr>

            <td>

                <strong>#{ticket.id}</strong>

            </td>

            <td>

                <div className="ticket-title">

                    {ticket.title}

                </div>

            </td>

            <td>

                <span className={`badge ${getStatusClass(ticket.status)}`}>

                    {ticket.status.replace("_", " ")}

                </span>

            </td>

            <td>

                <span className={`badge ${getPriorityClass(ticket.priority)}`}>

                    {ticket.priority}

                </span>

            </td>

            <td>

                {ticket.assignee_name || "-"}

            </td>

            <td>

                {formatDate(ticket.created_at)}

            </td>

            <td>

                <div className="actions">

                    <button className="btn-view"
                        onClick={() => onView(ticket)}
                    >

                        Voir

                    </button>

                    <button className="btn-edit"
                        onClick={() => onEdit(ticket)}
                    >

                        Modifier

                    </button>

                    <button
                        className="btn-delete"
                        onClick={() => onDelete(ticket.id)}
                    >

                        Supprimer

                    </button>
                    <button
                        className="btn-secondary"
                        onClick={() => onStatus(ticket)}
                    >
                        Statut
                    </button>

                    <button
                        className="btn-secondary"
                        onClick={() => onAssign(ticket)}
                    >
                        Assigner
                    </button>

                </div>

            </td>

        </tr>

    );

};

export default TicketRow;
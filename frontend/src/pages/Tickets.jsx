import { useEffect, useMemo, useState } from "react";
import { AuthContext } from "../context/auth-context";
import { useContext } from "react";
import { listUsers } from "../services/api";

import {
  getAllTickets,
  deleteTicket,
} from "../services/ticketService";

import TicketTable from "../components/TableTicket";
import TicketModal from "../components/TicketModal";
import DeleteModal from "../components/DeleteModal";
import StatusModal from "../components/StatusModal";
import AssignModal from "../components/AssignModal";
import TicketDetailsModal from "../components/TicketDetailsModal";
import "../styles/tickets.css";

const Tickets = () => {
  // ================================
  // STATES
  // ================================

  const { user } = useContext(AuthContext);
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [users, setUsers] = useState([]);
  const [statusFilter, setStatusFilter] = useState("");

  const [priorityFilter, setPriorityFilter] = useState("");

  const [sortBy, setSortBy] = useState("created_desc");

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedTicket, setSelectedTicket] = useState(null);

  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [statusModalOpen, setStatusModalOpen] = useState(false);
  const [assignModalOpen, setAssignModalOpen] = useState(false);
  const [detailsModalOpen, setDetailsModalOpen] = useState(false);

  // ================================
  // LOAD TICKETS
  // ================================

  const loadTickets = async () => {
    try {
      setLoading(true);

      const data = await getAllTickets();

      setTickets(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
     const loadUsers = async () => {

        try {

            const data = await listUsers();

            setUsers(data);

        } catch (err) {

            console.error(err);

        }

    };
    loadTickets();
    loadUsers();
  }, []);

  // ================================
  // DELETE
  // ================================

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Supprimer ce ticket ?"
    );

    if (!confirmDelete) return;

    try {
      await deleteTicket(id);

      loadTickets();
    } catch (error) {
      console.error(error);
    }
  };

  // ================================
  // FILTERS
  // ================================

  const filteredTickets = useMemo(() => {
    let data = [...tickets];

    // Recherche

    if (search.trim() !== "") {
      data = data.filter((ticket) => {
        return (
          ticket.title
            .toLowerCase()
            .includes(search.toLowerCase()) ||

          ticket.description
            .toLowerCase()
            .includes(search.toLowerCase())
        );
      });
    }

    // Statut

    if (statusFilter !== "") {
      data = data.filter(
        (ticket) => ticket.status === statusFilter
      );
    }

    // Priorité

    if (priorityFilter !== "") {
      data = data.filter(
        (ticket) => ticket.priority === priorityFilter
      );
    }

    // Tri

    switch (sortBy) {
      case "created_desc":
        data.sort(
          (a, b) =>
            new Date(b.created_at) -
            new Date(a.created_at)
        );
        break;

      case "created_asc":
        data.sort(
          (a, b) =>
            new Date(a.created_at) -
            new Date(b.created_at)
        );
        break;

      case "priority":
        data.sort((a, b) =>
          a.priority.localeCompare(b.priority)
        );
        break;

      case "status":
        data.sort((a, b) =>
          a.status.localeCompare(b.status)
        );
        break;

      default:
        break;
    }

    return data;
  }, [
    tickets,
    search,
    statusFilter,
    priorityFilter,
    sortBy,
  ]);
    // ====================================
  // JSX
  // ====================================

  return (
    <div className="tickets-page">

      {/* ================= HEADER ================= */}

      <div className="tickets-header">

        <div>
          <h1>Tickets</h1>

          <p>
            Gérez et suivez tous les tickets d'incidents
          </p>
        </div>

        <button
          className="btn-primary"
          onClick={() => {
            setSelectedTicket(null);
            setIsModalOpen(true);
          }}
        >
          + Nouveau ticket
        </button>

      </div>

      {/* ================= FILTERS ================= */}

      <div className="tickets-filters">

        {/* Recherche */}

        <input
          type="text"
          placeholder="Rechercher un ticket..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        {/* Statut */}

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="">Tous les statuts</option>
          <option value="ouvert">Ouvert</option>
          <option value="en_cours">En cours</option>
          <option value="resolu">Résolu</option>
          <option value="ferme">Fermé</option>
        </select>

        {/* Priorité */}

        <select
          value={priorityFilter}
          onChange={(e) => setPriorityFilter(e.target.value)}
        >
          <option value="">Toutes les priorités</option>
          <option value="basse">Basse</option>
          <option value="moyenne">Moyenne</option>
          <option value="haute">Haute</option>
          <option value="critique">Critique</option>
        </select>

        {/* Tri */}

        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
        >
          <option value="created_desc">
            Plus récents
          </option>

          <option value="created_asc">
            Plus anciens
          </option>

          <option value="priority">
            Priorité
          </option>

          <option value="status">
            Statut
          </option>

        </select>

      </div>

      {/* ================= TABLE ================= */}

      {loading ? (

        <div className="loading">
          Chargement...
        </div>

      ) : (

        <TicketTable
          tickets={filteredTickets}
          onDelete={handleDelete}
          onEdit={(ticket) => {
            setSelectedTicket(ticket);
            setIsModalOpen(true);
          }}
          onStatus={(ticket) => {
            setSelectedTicket(ticket);
            setStatusModalOpen(true);
          }}
          onAssign={(ticket) => {
            setSelectedTicket(ticket);
            setAssignModalOpen(true);
          }}
          onView={(ticket) => {
            setSelectedTicket(ticket);
            setDetailsModalOpen(true);
          }}
        
        />

      )}

      <TicketModal
        isOpen={isModalOpen}
        ticket={selectedTicket}
        creatorId={user.ids}
        onClose={() => setIsModalOpen(false)}
        onSuccess={loadTickets}
      />
      <DeleteModal
        isOpen={deleteModalOpen}
        ticket={selectedTicket}
        onClose={() => setDeleteModalOpen(false)}
        onSuccess={loadTickets}
      />

      <StatusModal
        isOpen={statusModalOpen}
        ticket={selectedTicket}
        onClose={() => setStatusModalOpen(false)}
        onSuccess={loadTickets}
      />

      <AssignModal
        isOpen={assignModalOpen}
        ticket={selectedTicket}
        users={users}
        onClose={() => setAssignModalOpen(false)}
        onSuccess={loadTickets}
      />
      <TicketDetailsModal
        isOpen={detailsModalOpen}
        ticket={selectedTicket}
        onClose={() => setDetailsModalOpen(false)}
      />
    </div>
    
  );
  
};


export default Tickets;

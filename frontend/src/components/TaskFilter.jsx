import { ListFilter } from "lucide-react";

function TaskFilter({ filters, onFilterChange }) {
    return (
        <div className="task-filter">

            <div className="filter-heading">
                <ListFilter size={18} />
                <span>Filters</span>
            </div>

            <div className="filter-fields">

                <div className="filter-group">
                    <label htmlFor="status-filter">Status</label>

                    <select
                        id="status-filter"
                        value={filters.status}
                        onChange={(e) =>
                            onFilterChange("status", e.target.value)
                        }
                    >
                        <option value="">All statuses</option>
                        <option value="Pending">Pending</option>
                        <option value="Completed">Completed</option>
                    </select>
                </div>

                <div className="filter-group">
                    <label htmlFor="priority-filter">Priority</label>

                    <select
                        id="priority-filter"
                        value={filters.priority}
                        onChange={(e) =>
                            onFilterChange("priority", e.target.value)
                        }
                    >
                        <option value="">All priorities</option>
                        <option value="Low">Low</option>
                        <option value="Medium">Medium</option>
                        <option value="High">High</option>
                    </select>
                </div>

            </div>

        </div>
    );
}

export default TaskFilter;
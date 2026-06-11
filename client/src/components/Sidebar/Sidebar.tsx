import "../SearchBar/SearchBar";
import SearchBar from "../SearchBar/SearchBar";
import "./Sidebar.css";

interface SidebarProps {
  queryString: string
  onQueryStringChange: (value: string) => void
}

function Sidebar({ queryString, onQueryStringChange }: SidebarProps) {

  return (
    <div className="sidebar">
      <h2>Maps Clone</h2>
      <SearchBar
        queryString={queryString}
        onChange={onQueryStringChange}
      />
    </div>
  );
}

export default Sidebar;

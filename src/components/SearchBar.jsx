import {Search, X } from "lucide-react"; 
import Button from "react-bootstrap/esm/Button";
import NavDropdown from 'react-bootstrap/NavDropdown';


export default function SearchBar({searchTerm, setSearchTerm,region, setRegion}){
  const haveText = searchTerm.trim().length > 0 ; 
  return(
        <div className="d-flex align-items-center ms-auto"> 
          <div className="d-flex align-items-center">
            <NavDropdown title={region} id="navbarScrollingDropdown">
              <NavDropdown.Item onClick={()=>{setRegion("all"); setSearchTerm("")}}>All</NavDropdown.Item>
              <NavDropdown.Item onClick={()=>setRegion("Americas")}>Americas</NavDropdown.Item>
              <NavDropdown.Item onClick={()=>setRegion("Asia")}>Asia</NavDropdown.Item>
              <NavDropdown.Item onClick={()=>setRegion("Europe")}>Europe</NavDropdown.Item>
              <NavDropdown.Item onClick={()=>setRegion("Africa")}>Africa</NavDropdown.Item>
              <NavDropdown.Item onClick={()=>setRegion("Oceania")}>Oceania</NavDropdown.Item>
            </NavDropdown>

            <div className="rounded-4 p-3">
              <div className="input-group">
                <span className="input-group-text bg-transparent text-dark border-0">
                    <Search size={18}/>
                </span>

                <input className="form-control bg-transparent text-dark border-0"
                type='text'
                value={searchTerm}
                onChange={(e)=>setSearchTerm(e.target.value)}
                placeholder='Search country'
                aria-label="Search country"
                />

                {haveText ? (
                  <button
                    className="btn btn-sm btn-dark"
                    type='button'
                    onClick={()=>setSearchTerm("")}
                    aria-labelledby="Clear search"
                    title='Clear' ><X size={16}/></button>) 
                  : null 
                }

              </div>

            </div>
          </div>
        </div>
  )
}
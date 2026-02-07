export default function CountryCard({ country }) {
  return (
    <div>
          <article className="movie-card glass rounded-4 h-100">
            <div className="poster-wrap">
              <img 
                className="poster" 
                src={country?.flags?.png} 
                alt={country?.name?.common || "Country flag"} 
                loading="lazy" />

              <div className="poster-badges">
                <span className="badge badge-soft rounded-pill px-3 py-2 d-inline-flex align-items-center gap-2">
                  {country.region || "—"}
                </span>
                <span className="badge badge-soft rounded-pill px-3 py-2 d-inline-flex align-items-center gap-2">
                  {country.population?.toLocaleString?.() || "—"}
                </span>
              </div>
            </div>

            <div>
              <h3 className="h5 mb-1">{country?.name.common || "Unnamed Country"}</h3>
              <div className="muted small mb-3">
                {country.capital ? country.capital[0] : "No Capital"}
              </div>
              
            </div>
          </article>
    </div>
  )
}
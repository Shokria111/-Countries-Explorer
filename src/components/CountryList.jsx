import CountryCard from "./CountryCard";

export default function CountryList({countries}){
  


  return(
    <div className="row gx-0 gy-5 justify-content-center">
      {countries.map((country)=>(
        <div className="col-12 col-md-6 col-lg-4" key={country.cca3}>
          <CountryCard country={country}/>
        </div>
      ))}
    </div>
  ); 
}
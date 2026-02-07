import { useState } from 'react';
import './App.css';
import NavBar from './components/NavBar';
import { useEffect } from 'react';
import SkeletonGrid from './components/SkeletonGrid';
import CountryList from './components/CountryList';

function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const[region, setRegion] = useState("all");
  const[countries, setCountries] = useState([]);
   const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const trimedText = searchTerm.trim();

   useEffect(()=>{

 
    const controller = new AbortController();

    async function fetchCountries(){
        try{
          setLoading(true);
          setError(null);

          let url = "https://restcountries.com/v3.1/all";

          if(trimedText && trimedText.length >= 2){
            url = `https://restcountries.com/v3.1/name/${encodeURIComponent(trimedText)}`;
          }
          else if(region !== "all"){
            url = `https://restcountries.com/v3.1/region/${region}`;
        
          } else {
            url = "https://restcountries.com/v3.1/all";
          }
        
          const result = await fetch(url, {signal: controller.signal}); 
          const data = await result.json();

          if(!result.ok){
           throw new Error(data.message || 'NO RESULTS');  
           return; 
          }
          setCountries(data || []);

        }catch(error){
          if(error.name !== 'AbortError'){
            setError(error.message || 'Something went wrong');
            setCountries([]);
          }
        }finally{
          setLoading(false);
        }
    }


    fetchCountries();
    return()=>{
      controller.abort();
    }

},[trimedText, region]);



  return (
    <>
      <NavBar
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        region={region}
        setRegion={setRegion}
      />
     <div className="hero-text">
      <h3>Together lets discover the world!</h3>
      <h4>Get to Know about your dream destination more!</h4>
     </div>
      

      {error && ( 
        <div className='alert alert-danger text-center mt-3'>
          <strong>Opps: </strong>{error}
          <button 
              className='btn btn-sm btn-light ms-3'
              onClick={() => setRegion("all")}
              >
                Try Again</button>
        </div>
       )
      }

      {!error && !loading && countries.length === 0 && (
        <div className='alert alert-info text-center'>
        NO results found
        </div>
        
        )
      }
      
      {loading && (
        <>
        {/* <p className='text-center'> Loading countries...</p> */}
        <SkeletonGrid/>
        </>
      )}

      <CountryList countries={countries} />
    </>
  )
}

export default App

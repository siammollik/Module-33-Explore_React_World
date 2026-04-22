import React from 'react';

const Country = ({country}) => {
    console.log(country);
    return (
        <div>
            <h3>Name :{country.name.common}</h3>
            <p>Region :{country.region.region}</p>
            <p>Population:{country.population.population}</p>
            <p>Capital:{country.capital.capital}</p>
            <p>Language:{country.languages.languages.eng}</p>
            <img className='flags' src={country.flags.flags.png} alt={country.flags.flags.alt}/>
        </div>
    );
};

export default Country;
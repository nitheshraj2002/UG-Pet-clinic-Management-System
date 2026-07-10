import React from 'react'
import { Link } from 'react-router-dom';

const content = [
    {
        h3: 'Pet DentalCare',
        para: 'Diam amet eos at no eos sit lorem, amet rebum ipsum clita stet, diam sea est magna diam eos, rebum sit vero stet ipsum justo',
        link: 'Read More'
    },
    {
        h3: 'Pet Boarding',
        para:'Diam amet eos at no eos sit lorem, amet rebum ipsum clita stet, diam sea est magna diam eos, rebum sit vero stet ipsum justo',
        link:'Read More'
    },
    {
        h3: 'Pet Feeding',
        para: 'Diam amet eos at no eos sit lorem, amet rebum ipsum clita stet, diam sea est magna diam eos, rebum sit vero stet ipsum justo',
        link: 'Read More'
    },
    {
        h3: 'Pet Grooming',
        para: 'Diam amet eos at no eos sit lorem, amet rebum ipsum clita stet, diam sea est magna diam eos, rebum sit vero stet ipsum justo',
        link: 'Read More'
    },
    {
        h3: 'Pet Training',
        para: 'Diam amet eos at no eos sit lorem, amet rebum ipsum clita stet, diam sea est magna diam eos, rebum sit vero stet ipsum justo',
        link: 'Read More'
    },
    {
        h3: 'Pet Exercise',
        para: 'Diam amet eos at no eos sit lorem, amet rebum ipsum clita stet, diam sea est magna diam eos, rebum sit vero stet ipsum justo',
        link: 'Read More'
    },
    {
        h3: 'Pet Treatment',
        para: 'Diam amet eos at no eos sit lorem, amet rebum ipsum clita stet, diam sea est magna diam eos, rebum sit vero stet ipsum justo',
        link: 'Read More'
    },
    {
        h3: 'Pet Surgery',
        para: 'Diam amet eos at no eos sit lorem, amet rebum ipsum clita stet, diam sea est magna diam eos, rebum sit vero stet ipsum justo',
        link: 'Read More'
    },
    {
        h3: 'Pet Pharmacy',
        para: 'Diam amet eos at no eos sit lorem, amet rebum ipsum clita stet, diam sea est magna diam eos, rebum sit vero stet ipsum justo',
        link: 'Read More'
    }
];

const Services = () => {
  return (
    <div className="container-fluid bg-light pt-5">
        <div className="container py-5">
            <div className="d-flex flex-column text-center mb-5">
                <h4 className="text-secondary mb-3">Our Services</h4>
                <h1 className="display-4 m-0"><span className="text-primary">Premium</span> Pet Services</h1>
            </div>
            <div className="row pb-3">
            {content.map((item, index) => (
                <div className="col-md-6 col-lg-4 mb-4">
                    <div className="d-flex flex-column text-center bg-white mb-2 p-3 p-sm-5">
                        <h3 className="flaticon-house display-3 font-weight-normal text-secondary mb-3"></h3>
                        <h3 className="mb-3">{item.h3}</h3>
                        <p>{item.para}</p>
                        <Link to="readmore" lassName="text-uppercase font-weight-bold" >{item.link}</Link>
                    </div>
                </div>
            ))}
            </div>
        </div>
    </div> 
  )
}

export default Services
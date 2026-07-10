import React from 'react'
import { Link } from 'react-router-dom';

const About = () => {
  return (
    <div className="container py-5">
        <div className="row py-5">
            <div className="col-lg-7 pb-5 pb-lg-0 px-3 px-lg-5">
                <h4 className="text-secondary mb-3">About Us</h4>
                <h1 className="display-4 mb-4"><span className="text-primary">Boarding</span> & <span className="text-secondary">Daycare</span></h1>
                <h5 className="text-muted mb-3">Here your pet clinic know that leaving your dog or cat can be stressful Whether you're going on vacation or just need a place your pet can be safe while you're at work, deciding on the right option can be hard. Today our vets explain the differences between two common options: daycare and boarding.</h5>
                <p className="mb-4">  While pet boarding facilities may once have been grim, dingy places where animals stayed locked in their cages for long periods, times have changed! These days, your dog can have fun socializing and playing while you're away, and your cat can have a relaxing vacation in a clean, fresh-smelling facility complete with plenty of love and attention.</p>
                <ul className="list-inline">
                    <li><h5><i className="fa fa-check-double text-secondary mr-3"></i>Best In Industry</h5></li>
                    <li><h5><i className="fa fa-check-double text-secondary mr-3"></i>Emergency Services</h5></li>
                    <li><h5><i className="fa fa-check-double text-secondary mr-3"></i>24/7 Customer Support</h5></li>
                </ul>
                <Link to="learnmore" className="btn btn-lg btn-primary mt-3 px-4" >Learn More</Link>
                {/* <a href="" className="btn btn-lg btn-primary mt-3 px-4">Learn More</a> */}
            </div>
            <div className="col-lg-5">
                <div className="row px-3">
                    <div className="col-12 p-0">
                        <img className="img-fluid w-100" src="img/about-1.jpg" alt=""/>
                    </div>
                    <div className="col-6 p-0">
                        <img className="img-fluid w-100" src="img/about-2.jpg" alt=""/>
                    </div>
                    <div className="col-6 p-0">
                        <img className="img-fluid w-100" src="img/about-3.jpg" alt=""/>
                    </div>
                </div>
            </div>
        </div>
    </div>
    
  )
}

export default About
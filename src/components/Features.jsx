import React from 'react'

const Care = ["Best In Industry","Emergency Services","Special Care","Customer Support"];

const Features = () => {
  return (
    <div className="container">
        <div className="row align-items-center">
            <div className="col-lg-5">
                <img className="img-fluid w-100" src="img/feature.jpg" alt="" />
            </div>
            <div className="col-lg-7 py-5 py-lg-0 px-3 px-lg-5">
                <h4 className="text-secondary mb-3">Why Choose Us?</h4>
                <h1 className="display-4 mb-4"><span className="text-primary">Special Care</span> On Pets</h1>
                <p className="mb-4">Proper pet care is the basis of responsible pet ownership. It is important when you adopt a pet to understand it is a lifetime commitment to a furry family member that depends on you for his or her health and well-being. </p>
                <p className="mb-4">Happily, the unconditional love and joy that pets bring to our lives more than makes up for the added responsibility that comes with welcoming adding a furry child to your family. To ensure your pet’s health and happiness, following are the necessities that all responsible pet owners need to provide. </p>
                <div className="row py-2">
                {Care.map((item, index) => (
                    <div className="col-6">
                        <div className="d-flex align-items-center mb-4">
                            <h1 className="flaticon-cat font-weight-normal text-secondary m-0 mr-3"></h1>
                            <h5 className="text-truncate m-0">{item}</h5>
                        </div>
                    </div>
                ))}
                </div>
            </div>
        </div>
    </div>
    
  )
}

export default Features
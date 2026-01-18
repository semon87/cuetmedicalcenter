import React from "react";

function Doctor() {
  return (
    <div className="container mx-auto my-10  " id="doctor">
      <div className="grid grid-cols-4">
        <div></div>
        <div className="col-span-2 text-center py-1">
          {/* <h2 className="text-2xl font-medium pb-3">
            Doctor
          </h2> */}
          <h1 className="text-3xl font-bold">
            Our
            <span className="text-blue-800"> Specialist </span>Doctors Team
          </h1>
        </div>
      </div>
      <div className="relative  ">
        <div className="carousel rounded-box w-full gap-x-3 mt-10 mb-19 ">
          <div className="carousel-item ">
            <div className="card bg-base-100 w-96 shadow-lg hover:shadow-xl cursor-pointer transition-shadow duration-300">
              <figure className="">
                <img
                  src="/image/female.jpg"
                  alt=""
                  className="w-150 h-100 object-cover rounded-t-lg"
                />
              </figure>
              <div className="card-body  shadow-xl rounded-b-lg ">
                <h2 className="card-title">
                  Dr. Sadia Khan
                  <div className="badge badge-secondary p-2">Dentist</div>
                </h2>
                <p>MBBS, FCPS (Medicine), MRCP (UK)</p>
                {/* <div className="card-actions justify-end">
                <div className="badge badge-outline">MBBS</div>
                <div className="badge badge-outline">FCPS</div>
              </div> */}
              </div>
            </div>
          </div>
          <div className="carousel-item">
            <div className="card bg-base-100 w-96 shadow-lg hover:shadow-xl cursor-pointer transition-shadow duration-300">
              <figure>
                <img
                  src="/image/doc1.jpg"
                  alt=""
                  className="w-150 h-100 object-cover"
                />
              </figure>
              <div className="card-body shadow-xl rounded-b-lg">
                <h2 className="card-title">
                  Dr. Ali Ahmed
                  <div className="badge badge-secondary p-2">Medicine</div>
                </h2>
                <p>MBBS, FCPS (Medicine), DHCP</p>
                {/* <div className="card-actions justify-end">
                <div className="badge badge-outline">MBBS</div>
                <div className="badge badge-outline">FCPS</div>
              </div> */}
              </div>
            </div>
          </div>
          <div className="carousel-item">
            <div className="card bg-base-100 w-96 shadow-lg hover:shadow-xl cursor-pointer transition-shadow duration-300">
              <figure>
                <img
                  src="/image/doc2.jpg"
                  alt=""
                  className="w-150 h-100 object-cover"
                />
              </figure>
              <div className="card-body shadow-xl rounded-b-lg">
                <h2 className="card-title">
                  Dr. Andrew Tate
                  <div className="badge badge-secondary p-2">Cardiologist</div>
                </h2>
                <p>MBBS, FCPS (Medicine), MRCP (UK)</p>
                {/* <div className="card-actions justify-end">
                <div className="badge badge-outline">MBBS</div>
                <div className="badge badge-outline">FCPS</div>
              </div> */}
              </div>
            </div>
          </div>
          <div className="carousel-item">
            <div className="card bg-base-100 w-96 shadow-lg hover:shadow-xl cursor-pointer transition-shadow duration-300">
              <figure>
                <img
                  src="/image/doc3.jpg"
                  alt=""
                  className="w-150 h-100 object-cover"
                />
              </figure>
              <div className="card-body shadow-xl rounded-b-lg">
                <h2 className="card-title">
                  Dr. Harun Khan
                  <div className="badge badge-secondary p-2">Gastrologist</div>
                </h2>
                <p>MBBS, FCPS (Medicine), MRCP (UK)</p>
                {/* <div className="card-actions justify-end">
                <div className="badge badge-outline">MBBS</div>
                <div className="badge badge-outline">FCPS</div>
              </div> */}
              </div>
            </div>
          </div>
          <div className="carousel-item">
            <div className="card bg-base-100 w-96 shadow-lg hover:shadow-xl cursor-pointer transition-shadow duration-300">
              <figure>
                <img
                  src="/image/doc4.jpg"
                  alt=""
                  className="w-150 h-100 object-cover"
                />
              </figure>
              <div className="card-body shadow-xl rounded-b-lg">
                <h2 className="card-title">
                  Dr. Niyaz Murshed
                  <div className="badge badge-secondary p-2">Cardiologist</div>
                </h2>
                <p>MBBS, FCPS (Medicine), MRCP (UK)</p>
                {/* <div className="card-actions justify-end">
                <div className="badge badge-outline">MBBS</div>
                <div className="badge badge-outline">FCPS</div>
              </div> */}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Doctor;

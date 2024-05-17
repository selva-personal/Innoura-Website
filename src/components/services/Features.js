import { service_list } from '@utils/data';
import React from 'react'

export default function Features({service}) {
  const content = service_list?.find((x) => x.title === service);
    return (
        <section
            className="ptb-60"
            style={{ background: "url('/payment-step.jpg')no-repeat center center / cover" , marginBottom:'120px'}}
        >
            <div className="container">
                <div className="row justify-content-center">
                    <div className="col-lg-6">
                        <div className="text-center mb-5">
                            <h2 className="text-white mb-3">{content?.feature_title}</h2>
                            <p className="text-off-white">
                               {content?.feature_content}
                            </p>
                        </div>
                    </div>
                </div>
                <div className="row mb--150">
                    {
                        content?.features?.map((x) =>{
                            return(
                                <div className="col-lg-3 col-md-6 col-sm-12" key={x.id}>
                                <div className="single-payment-step p-4 mb-4 mb-lg-0">
                                    {/* <img src="/pi-1.png" alt="icon" /> */}
                                   {x.icon}
                                    <h6 className="mt-3">{x.name}</h6>
                                    <p className="mb-0">{x.description}</p>
                                </div>
                            </div>
                            )
                        })
                    }
                  
                </div>
            </div>
        </section>
    )
}

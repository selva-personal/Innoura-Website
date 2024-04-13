import { service_list } from '@utils/data';
import React from 'react'
import { FcSalesPerformance } from "react-icons/fc";
import { FcBullish } from "react-icons/fc";
import { FcComboChart } from "react-icons/fc";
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
                                <div className="col-lg-3 col-md-6 col-sm-12">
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
                    {/* <div className="col-lg-3 col-md-6 col-sm-12">
                        <div className="single-payment-step p-4 mb-4 mb-lg-0">
                            <img src="/pi-1.png" alt="icon" />
                            <h6 className="mt-3">Register for Free</h6>
                            <p className="mb-0">Simply sign up online for free and verify your identity.</p>
                        </div>
                    </div>
                    <div className="col-lg-3 col-md-6 col-sm-12">
                        <div className="single-payment-step p-4 mb-4 mb-lg-0">
                            <img src="/pi-2.png" alt="icon" />
                            <h6 className="mt-3">Set up your Transfer</h6>
                            <p className="mb-0">Add a recipient's details and choose which currency ...</p>
                        </div>
                    </div>
                    <div className="col-lg-3 col-md-6 col-sm-12">
                        <div className="single-payment-step p-4 mb-4 mb-lg-0">
                            <img src="/pi-3.png" alt="icon" />
                            <h6 className="mt-3">Make your Payment</h6>
                            <p className="mb-0">Send us your funds with a bank transfer and we'll notify..</p>
                        </div>
                    </div>
                    <div className="col-lg-3 col-md-6 col-sm-12">
                        <div className="single-payment-step p-4 mb-4 mb-lg-0">
                            <img src="/pi-4.png" alt="icon" />
                            <h6 className="mt-3">Enjoy your Service</h6>
                            <p className="mb-0">We inform you when the money has been sent and can also ...</p>
                        </div>
                    </div> */}
                </div>
            </div>
        </section>
    )
}

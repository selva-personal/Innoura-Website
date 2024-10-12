import Link from 'next/link'
import React from 'react'


export default function JMOTwo() {
    return (
        <section className="payment-feature-img pt-200">
            <div className="container">
                <div className="row align-items-center">
                <div className="col-lg-7">
                        <div
                            className="payment-feature-img-right text-center position-relative mt-5 mt-lg-0"
                        >
                            <div className="payment-feature-mockup position-relative">
                                <img
                                    src="/payment-mock.png"
                                    className="img-fluid"
                                    alt="Mocup"
                                />
                            </div>
                            <div className="payment-feture-shape">
                                <img
                                    src="/payment-ft-2.png"
                                    className="shape-one shadow-lg"
                                    alt="Tax"
                                />
                                <img
                                    src="/payment-ft.png"
                                    className="shape-two shadow-lg"
                                    alt="Tax"
                                />
                                <img
                                    src="/p-dot.png"
                                    className="shape-three"
                                    alt="dot"
                                />
                                <img
                                    src="/payment-ft.png"
                                    className="shape-four"
                                    alt="shape"
                                />
                                <img
                                    src="/pink-circle.png"
                                    className="shape-five"
                                    alt="shape"
                                />
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-5">
                        <div className="payment-feature-img-left mb-5 mb-lg-0">
                            <h2 className="mb-4">
                            Advanced Memory Management Using AI-GC Analyzer
                            </h2>
                            <p className="mb-4">
                            Optimize Java application performance effortlessly with JMO's AI-driven insights and tailored heap settings. Streamline GC analysis, automate log reviews, and enhance memory management for improved speed and developer productivity. Your ultimate DevOps companion!
                            </p>
                            <Link href='/java-memory-optimizer' >
                                <div className="btn-gradient-sqr">Get Started</div>
                            </Link>
                        </div>
                    </div>
                    
                </div>
            </div>
        </section>
    )
}

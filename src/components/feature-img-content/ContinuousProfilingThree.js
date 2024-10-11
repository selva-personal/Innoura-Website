import Link from 'next/link'
import React from 'react'


export default function ContinuousProfilingThree() {
    return (
        <section className="payment-feature-img pt-200">
            <div className="container">
                <div className="row align-items-center">
                    <div className="col-lg-5">
                        <div className="payment-feature-img-left mb-5 mb-lg-0">
                            <h2 className="mb-4">
                            Optimize applications with real-time performance data
                            </h2>
                            <p className="mb-4">
                            Enhance app performance with Innoura's Continuous Profiling, which uncovers inefficiencies and supports quick, informed decisions. Gain real-time insights into CPU, memory, and I/O operations for optimized applications and improved user satisfaction.
                            </p>
                            <Link href='/continuous-profiling' >
                                <div className="btn-gradient-sqr">Get Started</div>
                            </Link>
                        </div>
                    </div>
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
                                    src="/blue-shape.png"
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
                </div>
            </div>
        </section>
    )
}

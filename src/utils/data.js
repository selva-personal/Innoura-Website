import {
  BiServer,
  BiNews,
  BiDetail,
  BiRocket,
  BiPaperPlane,
  // BiHelpCircle,
  BiLogIn,
  BiUser,
  BiError,
} from "react-icons/bi";
import { HiOutlineAcademicCap } from "react-icons/hi";
import { BsFillEnvelopeFill, BsHeadset } from "react-icons/bs";
import { FaLaptopCode, FaRegClock, FaRegTrashAlt } from "react-icons/fa";
import { FaLocationDot } from "react-icons/fa6";
import { MdPhoneCallback } from "react-icons/md";
import Circle from "@components/common/Circle";
// import colour from "sharp/lib/colour";
import { Tooltip } from "antd";

import { FcSalesPerformance } from "react-icons/fc";
import { FcBullish } from "react-icons/fc";
import { FcComboChart } from "react-icons/fc";
import { FcPositiveDynamic } from "react-icons/fc";
const IconBoxData = [
  {
    classOption: "bg-primary",
    icon: "fal fa-layer-group fa-2x text-white",
    title: "Good Performance",
    description:
      "Appropriately grow competitive leadership rather than strategic technically sound processes without state .",
  },
  {
    id: 2,
    classOption: "bg-danger",
    icon: "fal fa-shield-check fa-2x text-white",
    title: "Highly Secure",
    description:
      "Appropriately grow competitive leadership rather than strategic technically sound processes without state.",
  },
  {
    id: 3,
    classOption: "bg-dark",
    icon: "fal fa-code fa-2x text-white",
    title: "Fast Development",
    description:
      "Appropriately grow competitive leadership rather than strategic technically sound processes without state.",
  },
];
const FaqOneData = [
  {
    faqTitle: "How does back pricing work?",
    faqDesc:
      "Progressively e-enable collaborative inexpensive supply chains. Efficiently maintain economically methods of empowerment for synergistic sound scenarios.",
  },
  {
    id: 2,
    faqTitle: "How do I calculate how much price?",
    faqDesc:
      "Globally benchmark customized mindshare before clicks-and-mortar partnerships. Efficiently maintain economically sound scenarios and whereas client-based progressively.",
  },
  {
    id: 3,
    faqTitle: "Can you show me an example?",
    faqDesc:
      "Dynamically visualize whereas competitive relationships. Progressively benchmark customized partnerships generate interdependent benefits rather sound scenarios and robust alignments.",
  },
];

const TestimonialData = [
  {
    authorImg: "/testimonial/1.jpg",
    authorName: "Mr.Rupan Oberoi",
    authorTitle: "Founder and CEO at Amaara Herbs",
    quoteTitle: "The Best Template You Got to Have it!",
    authorQuote:
      "Globally network long-term high-impact schemas vis-a-vis distinctive e-commerce cross-media than ethical",
  },
  {
    id: 2,
    authorImg: "/testimonial/2.jpg",
    authorName: "Joan Dho",
    authorTitle: "Founder and CTO",
    quoteTitle: "Best Template for SAAS Company!",
    authorQuote:
      "Dynamically create innovative core competencies with effective best practices promote innovative infrastructures.",
  },
  {
    id: 3,
    authorImg: "/testimonial/3.jpg",
    authorName: "Ranu Mondal",
    authorTitle: "Lead Developer",
    quoteTitle: "It is undeniably good!",
    authorQuote:
      "Rapidiously supply client-centric e-markets and maintainable processes progressively engineer",
  },
  {
    id: 4,
    authorImg: "/testimonial/4.jpg",
    authorName: "Mr.Rupan Oberoi",
    authorTitle: "Founder and CEO at Amaara Herbs",
    quoteTitle: "The Best Template You Got to Have it!",
    authorQuote:
      "Globally network long-term high-impact schemas vis-a-vis distinctive e-commerce cross-media than ethical",
  },
];

const TestimonialOneData = [
  {
    id: "#testimonial-tab-1",
    activeClass: "active",
    title: "The Best Template You Got to Have it!",
    desc: "Globally network long-term high-impact schemas vis-a-vis distinctive e-commerce cross-media infrastructures rather than ethical sticky alignments rather than global. Plagiarize technically sound total linkage for leveraged value media web-readiness and premium processes.",
    authorName: "Joe Richard",
    authorDesn: "Visual Designer",
    authorThumb: "/testimonial/t-1.jpg",
    authorAvatar: "/testimonial/1.jpg",
  },
  {
    id: "#testimonial-tab-2",
    title: "Embarrassed by the First Version.",
    desc: "Energistically streamline robust architectures whereas distributed mindshare. Intrinsicly leveraother backend growth strategies through 24/365 products. Conveniently pursue revolutionary communities for compelling process improvements.",
    authorName: "Rupan Oberoi",
    authorDesn: "Web Designer",
    authorThumb: "/testimonial/t-2.jpg",
    authorAvatar: "/testimonial/2.jpg",
  },
  {
    id: "#testimonial-tab-3",
    title: "The Best Template You Got to Have it!",
    desc: "Globally network long-term high-impact schemas vis-a-vis distinctive e-commerce cross-media infrastructures rather than ethical sticky alignments rather than global. Plagiarize technically sound total linkage for leveraged value media web-readiness and premium processes.",
    authorName: "Joe Richard",
    authorDesn: "Visual Designer",
    authorThumb: "/testimonial/t-3.jpg",
    authorAvatar: "/testimonial/3.jpg",
  },
  {
    id: "#testimonial-tab-4",
    title: "The Best Template You Got to Have it!",
    desc: "Globally network long-term high-impact schemas vis-a-vis distinctive e-commerce cross-media infrastructures rather than ethical sticky alignments rather than global. Plagiarize technically sound total linkage for leveraged value media web-readiness and premium processes.",
    authorName: "Joe Richard",
    authorDesn: "Visual Designer",
    authorThumb: "/testimonial/t-4.jpg",
    authorAvatar: "/testimonial/4.jpg",
  },
  {
    id: "#testimonial-tab-5",
    title: "The Best Template You Got to Have it!",
    desc: "Globally network long-term high-impact schemas vis-a-vis distinctive e-commerce cross-media infrastructures rather than ethical sticky alignments rather than global. Plagiarize technically sound total linkage for leveraged value media web-readiness and premium processes.",
    authorName: "Joe Richard",
    authorDesn: "Visual Designer",
    authorThumb: "/testimonial/t-5.jpg",
    authorAvatar: "/testimonial/5.jpg",
  },
];

const registerTestimonial = [
  // {
  //   active: "active show",
  //   target: "testimonial-tab-1",
  //   header: "The Best Template You Got to Have it!",
  //   info: "Globally network long-term high-impact schemas vis-a-vis distinctive e-commerce cross-media infrastructures rather than ethical sticky alignments rather than global.",
  //   name: "Joe Richard",
  //   title: "Visual Designer",
  // },
  {
    target: "testimonial-tab-2",
    header: "Amazing Quiety template!",
    info: "Distinctively engineer client-centered information. Progressively customize client-centered repurpose viral e-services whereas before 24/7 total linkage.",
    name: "Oberoi R.",
    title: "CEO at Herbs",
  },
  {
    target: "testimonial-tab-3",
    header: "Embarrassed by the First Version!",
    info: " Efficiently whiteboard cross-unit meta-services. Quickly transition standardized schemas via leveraged users. Assertively actualize mission-critical supply chains through.",
    name: "Joan Dho",
    title: "Founder and CTO",
  },
];
const registerTestimonialTarget = [
  {
    active: "active",
    target: "#testimonial-tab-1",
    image: "/testimonial/1.jpg",
  },
  {
    target: "#testimonial-tab-2",
    image: "/testimonial/2.jpg",
  },
  {
    target: "#testimonial-tab-3",
    image: "/testimonial/3.jpg",
  },
];

///footer data
const footerPrimaryPages = [
  {
    title: "Home",
    href: "/",
  },
  {
    title: "Services ",
    href: "/services",
  },
  {
    title: "Product",
    href: "/services",
  },
  {
    title: "Blogs",
    href: "/blogs",
  },
  {
    title: "About",
    href: "/about",
  },
  // {
  //   title: "Integrations",
  //   href: "/integrations",
  // },
  // {
  //   title: "Integrations Single",
  //   href: "/integration-single",
  // },
];

const footerPages = [
  {
    icon: (
      <span className="fad fa-1x text-white">
        <BsFillEnvelopeFill />
      </span>
    ),
    title: <div>contactus@innoura.com</div>,
    href: "",
  },
  {
    icon: (
      <span className="fad fa-1x text-white">
        <FaLocationDot />
      </span>
    ),
    title: "3 Shenton Way,  ",
    title2: " #09-07 Shenton House,",
    title3: "Singapore - 068805",
    href: "/contact-us",
  },
  {
    icon: (
      <span className="fad fa-1x text-white">
        <FaLocationDot />
      </span>
    ),
    title:
      "Tek Tower, No.11 Ground Floor, Rajiv Gandhi Salai (OMR), Thoraipakkam, Chennai - 600097 ",

    href: "/contact-us",
  },
  {
    icon: (
      <span className="fad fa-1x text-white">
        <MdPhoneCallback />
      </span>
    ),
    title: "+914447835097",
    href: "/contact-us",
  },
  {
    title: " ",
    href: "/contact-us",
  },
];
const footerTemplate = [
  {
    image: (
      <div className="container">
        <img
          src="map/innouramap.png"
          width="222px"
          height="auto"
          alt="innouramap"
          style={{ position: "relative", bottom: "80px", maxWidth: "350px" }}
        />
        <div
        // style={{position:"fixed", marginBottom:"30px"}}
        >
          <div
            style={{
              marginLeft: "147px",
              position: "absolute",
              // top: "28px",
              fontSize: "12px",
              marginTop: "-200px",
            }}
          >
            <Tooltip title="INDIA">
              <span style={{ color: "red" }}>
                {" "}
                <Circle
                  textColor={"text"}
                  className="btn btn-secondary"
                ></Circle>
              </span>
            </Tooltip>
          </div>

          <div
            style={{
              marginLeft: "161px",
              position: "absolute",
              // top: "33px",
              fontSize: "12px",
              marginTop: "-190px",
            }}
          >
            <Tooltip title="SINGAPORE">
              <span style={{ color: "red" }}>
                {" "}
                <Circle
                  textColor={"text"}
                  className="btn btn-secondary"
                ></Circle>
              </span>
            </Tooltip>
          </div>
        </div>
      </div>
    ),

    href: "",
  },
  // {
  //   title: "Support",
  //   href: "/help-center",
  // },
  // {
  //   title: "Support Single",
  //   href: "/help-center-single",
  // },
  // {
  //   title: "Request for Demo",
  //   href: "/request-demo",
  // },
  // {
  //   title: "Coming Soon",
  //   href: "/coming-soon",
  // },
  // {
  //   title: "Career Single",
  //   href: "/career-single",
  // },
];

//navbar data
const navHomeOne = [
  {
    title: "Shift Left Perf Testing (SLPT)",
    info: "It's for SaaS Software Company",
    href: "shift-left-perf-testing",
  },
  // {
  //   title: "Java Profiler (JP) : CPU/Memory/Thread",
  //   info: " Modern Sass agency",
  //   href: "java-profiler",
  // },
  {
    title: "Java Memory Optimizer (JMO)",
    info: "Web Software Company",
    href: "java-memory-optimizer",
  },

  {
    title: "Continuous Profiling",
    info: " App and Software Landing",
    href: "continuous-profiling",
  },
];

const navHomeTwo = [
  {
    title: "Cyber Security",
    info: "Cyber Security Landing Page",
    href: "cyber-security",
  },
  {
    title: "Crypto Currency",
    info: "Crypto Currency Landing Page",
    href: "crypto-currency",
  },
  {
    title: "Game Solution",
    info: "Crypto Server Landing Page",
    href: "game-solution",
  },
  {
    title: "Payment Gatway",
    info: "Payment Landing Page",
    href: "payment-gateway",
  },
  {
    title: "Digital Marketing",
    info: "Digital Landing Page",
    href: "digital-marketing",
  },
  {
    title: "Conference",
    info: "Conference Landing Page",
    href: "conference",
  },

  {
    title: "Quiety Insurance",
    info: "Quiety Landing Page",
    href: "quiety-insurance",
  },

  {
    title: "Sass Marketing",
    info: "Sass Marketing Landing Page",
    href: "sass-marketing",
  },
];

//Offcanvas Menu
const offcanvasMenuData = [
  {
    title: "Sass Company 1",
    info: "It's for SaaS Software Company",
    href: "/",
  },
  {
    title: "Sass Company 2",
    info: " Modern Sass agency",
    href: "sass-company-two",
  },
  {
    title: "Desktop App",
    info: "Web Software Company",
    href: "desktop-app",
  },

  {
    title: "App Landing",
    info: " App and Software Landing",
    href: "app-landing",
  },
  {
    title: "Software Application",
    info: "IT solutions and SaaS Application",
    href: "software-application",
  },
  {
    title: "Startup Agency",
    info: "Different type of Agency",
    href: "startup-agency",
  },
  {
    title: "Data Analysis",
    info: " Software & Data Analysis",
    href: "data-analysis",
  },
  {
    title: "App Landing Two",
    info: "Software & Data Analysis",
    href: "app-landing-two",
  },
  {
    title: "IT Solution",
    info: "IT Solution and Sass Application",
    href: "it-solution",
  },
  {
    title: "Cyber Security",
    info: "Cyber Security Landing Page",
    href: "cyber-security",
  },
  {
    title: "Crypto Currency",
    info: "Crypto Currency Landing Page",
    href: "crypto-currency",
  },
  {
    title: "Game Solution",
    info: "Crypto Server Landing Page",
    href: "game-solution",
  },
  {
    title: "Payment Gatway",
    info: "Payment Landing Page",
    href: "payment-gateway",
  },
  {
    title: "Digital Marketing",
    info: "Digital Landing Page",
    href: "digital-marketing",
  },
  {
    title: "Conference",
    info: "Conference Landing Page",
    href: "conference",
  },
  {
    title: "Quiety Insurance",
    info: "Quiety Landing Page",
    href: "quiety-insurance",
  },
  {
    title: "Sass Marketing",
    info: "Sass Marketing Landing Page",
    href: "sass-marketing",
  },
];

const navCompanyLinks = [
  {
    title: "Contact Us",
    icon: <BiLogIn />,
    href: "contact-us",
  },
  {
    title: "Service Single",
    icon: <BiServer />,
    href: "single-service",
  },
  {
    title: "Our Latest News",
    icon: <BiNews />,
    href: "blogs",
  },
  {
    title: "News Details",
    icon: <BiDetail />,
    href: "blog-single",
  },
  {
    title: "Career",
    icon: <HiOutlineAcademicCap />,
    href: "career",
  },
  {
    title: "Career Single",
    icon: <HiOutlineAcademicCap />,
    href: "career-single",
  },
  {
    title: "Integrations",
    icon: <BiRocket />,
    href: "integrations",
  },
  {
    title: "Integrations Single",
    icon: <BiPaperPlane />,
    href: "integration-single",
  },
];

const navCompanyPage = [
  // {
  //   title: "Help Center",
  //   icon: <BiHelpCircle />,
  //   href: "help-center",
  // },
  {
    title: "Help Details",
    icon: <BsHeadset />,
    href: "help-center-single",
  },
  {
    title: "Request for Demo",
    icon: <FaLaptopCode />,
    href: "request-demo",
  },
  // {
  //   title: "User Login",
  //   icon: <BiLogIn />,
  //   href: "login",
  // },
  {
    title: "User SignUp",
    icon: <BiUser />,
    href: "register",
  },
  {
    title: "Recovery Account",
    icon: <FaRegTrashAlt />,
    href: "password-reset",
  },
  {
    title: "404 Page",
    icon: <BiError />,
    href: "404",
  },
  {
    title: "Coming Soon",
    icon: <FaRegClock />,
    href: "coming-soon",
  },
];

//
const testimonialAuthor = [
  {
    name: "Joe Richard",
    title: "Visual Designer",
    image: "/testimonial/1.jpg",
    target: "#testimonial-tab-1",
  },
  {
    name: "Rupan Oberoi",
    title: "Web Designer",
    image: "/testimonial/2.jpg",
    target: "#testimonial-tab-2",
  },
  {
    name: "Jon Doe",
    title: "Software Engineer",
    image: "/testimonial/3.jpg",
    target: "#testimonial-tab-3",
  },
  {
    name: "Hanry Luice",
    title: "App Developer",
    image: "/testimonial/4.jpg",
    target: "#testimonial-tab-4",
  },
  {
    name: "Ami Nijai",
    title: "Customer Support",
    image: "/testimonial/5.jpg",
    target: "#testimonial-tab-5",
  },
];

const testimonialOne = [
  {
    name: "Joe Richard",
    title: "Visual Designer",
    header: "The Best Template You Got to Have it!",
    description:
      " Globally network long-term high-impact schemas vis-a-vis distinctive e-commerce cross-media infrastructures rather than ethical sticky alignments rather than global. Plagiarize technically sound total linkage for leveraged value media web-readiness and premium processes.",
    image: "/testimonial/t-1.jpg",
    target: "testimonial-tab-1",
    active: "active show",
  },
  {
    name: "Rupan Oberoi",
    title: "Web Designer",
    header: "The Best Template You Got to Have it!",
    description:
      " Globally network long-term high-impact schemas vis-a-vis distinctive e-commerce cross-media infrastructures rather than ethical sticky alignments rather than global. Plagiarize technically sound total linkage for leveraged value media web-readiness and premium processes.",
    image: "/testimonial/t-2.jpg",
    target: "testimonial-tab-2",
  },
  {
    name: "Jon Doe",
    title: "Software Engineer",
    header: "The Best Template You Got to Have it!",
    description:
      " Globally network long-term high-impact schemas vis-a-vis distinctive e-commerce cross-media infrastructures rather than ethical sticky alignments rather than global. Plagiarize technically sound total linkage for leveraged value media web-readiness and premium processes.",
    image: "/testimonial/t-3.jpg",
    target: "testimonial-tab-3",
  },
  {
    name: "Hanry Luice",
    title: "App Developer",
    header: "The Best Template You Got to Have it!",
    description:
      " Globally network long-term high-impact schemas vis-a-vis distinctive e-commerce cross-media infrastructures rather than ethical sticky alignments rather than global. Plagiarize technically sound total linkage for leveraged value media web-readiness and premium processes.",
    image: "/testimonial/t-4.jpg",
    target: "testimonial-tab-4",
  },
  {
    name: "Ami Nijai",
    title: "Customer Support",
    header: "The Best Template You Got to Have it!",
    description:
      " Globally network long-term high-impact schemas vis-a-vis distinctive e-commerce cross-media infrastructures rather than ethical sticky alignments rather than global. Plagiarize technically sound total linkage for leveraged value media web-readiness and premium processes.",
    image: "/testimonial/t-5.jpg",
    target: "testimonial-tab-5",
  },
];

//pricing data
const pricingData = [
  {
    title: "Reduced Frequent Production Issues",
    price: "$25",
    time: "/month",
    desc: "Achieve a 30-50% reduction in production incidents, enhancing system reliability.",
    bgColor: "bg-gradient",
    textColor: "text-warning",
    btnColor: "btn-outline-primary",
    shape: "left--40 bottom--40",
    listItem: [
      {
        li: "Reduced Production Issues",
      },
      {
        li: "Enhanced Quality Assurance",
      },
      {
        li: "Increased Developer Productivity",
      },
      {
        li: "Cost Savings Achieved",
      },
      {
        li: "Faster Time-to-Market",
      },
      {
        li: "Improved Stakeholder Engagement",
      },
    ],
  },

  {
    title: "Enhanced Quality Assurance",
    price: "$45",
    time: "/month",
    desc : "Experience a 25- 40% decrease in postrelease defects, minimizing the need for hotfixes.",
    bgColor: "bg-gradient",
    textColor: "text-warning",
    btnColor: "btn-primary",

    listItem: [
      {
        li: "5 Team",
      },
      {
        li: "3 Installed Agent",
      },
      {
        li: "Real-Time Feedback",
      },
      {
        li: "Video Dedicated Support",
      },
      {
        li: "24 Attacked Targets Per Month",
      },
      {
        li: "Team Collaboration Tools",
      },
      {
        li: "Automated Updated Features",
      },
      {
        li: "24/7 Life time Support",
      },
    ],
  },

  {
    title: "Increased Developer Productivity",
    price: "$75",
    time: "/month",
    desc:"Enhance development efficiency by 20-30%, resulting in swifter rollout of essential features and updates.",
    bgColor: "bg-gradient",
    textColor: "text-warning",
    btnColor: "btn-outline-primary",
    shape: "right--40 top--40",
    listItem: [
      {
        li: "Increased Developer Productivity",
      },
      {
        li: "8 Installed Agent",
      },
      {
        li: "Real-Time Feedback",
      },
      {
        li: "Video Dedicated Support",
      },
      {
        li: "40 Attacked Targets Per Month",
      },
      {
        li: "Team Collaboration Tools",
      },
      {
        li: "Automated Updated Features",
      },
      {
        li: "24/7 Life time Support",
      },
    ],
  },
  {
    title: "Maximize Savings with Flexibility",
    price: "$25",
    time: "/month",
    desc:"Save up to 40% on infrastructure costs by transitioning to dynamic, ephemeral environments.",
    bgColor: "bg-gradient",
    textColor: "text-warning",
    btnColor: "btn-outline-primary",
    shape: "left--40 bottom--40",
    listItem: [
      {
        li: "Maximize Savings with Flexibility",
      },
      {
        li: "Enhanced Quality Assurance",
      },
      {
        li: "Increased Developer Productivity",
      },
      {
        li: "Cost Savings Achieved",
      },
      {
        li: "Faster Time-to-Market",
      },
      {
        li: "Improved Stakeholder Engagement",
      },
    ],
  },
  {
    title: "Accelerate Time To Market Efficiently",
    price: "$45",
    time: "/month",
    desc:"Implement efficient staging techniques to achieve a time-to-market that is 30-50% faster overall.",
    bgColor: "bg-gradient",
    textColor: "text-warning",
    btnColor: "btn-primary",

    listItem: [
      {
        li: "5 Team",
      },
      {
        li: "3 Installed Agent",
      },
      {
        li: "Real-Time Feedback",
      },
      {
        li: "Video Dedicated Support",
      },
      {
        li: "24 Attacked Targets Per Month",
      },
      {
        li: "Team Collaboration Tools",
      },
      {
        li: "Automated Updated Features",
      },
      {
        li: "24/7 Life time Support",
      },
    ],
  },
  {
    title: "Improved Stakeholder Engagement",
    price: "$75",
    time: "/month",
    desc:"Enhance collaboration and communication for successful stakeholder engagement solutions.",
    bgColor: "bg-gradient",
    textColor: "text-warning",
    btnColor: "btn-outline-primary",
    shape: "right--40 top--40",
    listItem: [
      {
        li: "Improved Stakeholder Engagement",
      },
      {
        li: "8 Installed Agent",
      },
      {
        li: "Real-Time Feedback",
      },
      {
        li: "Video Dedicated Support",
      },
      {
        li: "40 Attacked Targets Per Month",
      },
      {
        li: "Team Collaboration Tools",
      },
      {
        li: "Automated Updated Features",
      },
      {
        li: "24/7 Life time Support",
      },
    ],
  },
];

//integration data
const integrationOneRight = [
  {
    image: "/integations/7.png",
    className: "integration-7",
  },
  {
    image: "/integations/8.png",
    className: "integration-8",
  },
  {
    image: "/integations/9.png",
    className: "integration-9",
  },
  {
    image: "/integations/10.png",
    className: "integration-10",
  },
  {
    image: "/integations/11.png",
    className: "integration-11",
  },
  {
    image: "/integations/12.png",
    className: "integration-12",
  },
];

const integrationFeature = [
  {
    logo: "/integations/1.png",
    type: "Popular",
    class: "bg-primary-soft text-primary",
    title: "Google Drive",
    info: "Globally engage tactical niche markets rather than client-based competently generate unique e-services",
  },
  {
    logo: "/integations/2.png",
    type: "Free",
    class: "bg-warning-soft text-warning",
    title: "Google Drive",
    info: "Globally engage tactical niche markets rather than client-based competently generate unique e-services",
  },
  {
    logo: "/integations/3.png",
    type: "Advanced",
    class: "bg-success-soft text-success",
    title: "Google Drive",
    info: "Globally engage tactical niche markets rather than client-based competently generate unique e-services",
  },
  {
    logo: "/integations/4.png",
    type: "Premium",
    class: "bg-warning-soft text-warning",
    title: "Google Drive",
    info: "Globally engage tactical niche markets rather than client-based competently generate unique e-services",
  },
  {
    logo: "/integations/5.png",
    type: "Popular",
    class: "bg-primary-soft text-primary",
    title: "Google Drive",
    info: "Globally engage tactical niche markets rather than client-based competently generate unique e-services",
  },
  {
    logo: "/integations/6.png",
    type: "Basic",
    class: "bg-danger-soft text-danger",
    title: "Google Drive",
    info: "Globally engage tactical niche markets rather than client-based competently generate unique e-services",
  },
  {
    logo: "/integations/7.png",
    type: "Free",
    class: "bg-warning-soft text-warning",
    title: "Google Drive",
    info: "Globally engage tactical niche markets rather than client-based competently generate unique e-services",
  },
  {
    logo: "/integations/8.png",
    type: "Advanced",
    class: "bg-success-soft text-success",
    title: "Google Drive",
    info: "Globally engage tactical niche markets rather than client-based competently generate unique e-services",
  },
  {
    logo: "/integations/9.png",
    type: "Premium",
    class: "bg-warning-soft text-warning",
    title: "Google Drive",
    info: "Globally engage tactical niche markets rather than client-based competently generate unique e-services",
  },
];

const integrationOneLeft = [
  {
    image: "/integations/1.png",
    className: "integration-1",
  },
  {
    image: "/integations/2.png",
    className: "integration-2",
  },
  {
    image: "/integations/3.png",
    className: "integration-3",
  },
  {
    image: "/integations/4.png",
    className: "integration-4",
  },
  {
    image: "/integations/5.png",
    className: "integration-5",
  },
  {
    image: "/integations/6.png",
    className: "integration-6",
  },
];

//ourTeam data
const ourTeam = [
  {
    name: "Prem Kumar",
    title: "Chairman/Co-Founder",
    image: "/coreteam/premkumar.jpg",
  },
  {
    name: "S R Venkatramanan",
    title: "Senior Advisor",
    image: "/coreteam/s-r-venkatramanan.png",
  },
  // {
  //   name: "Riaz Ebrahim Mohamed",
  //   title: "Cyber Security Expert",
  //   // image: "/coreteam/coreteam.jpg",
  //   image: "/team/team-2.jpg",

  // },
  {
    name: "Thiru Kumaran",
    title: "Advisor",
    image: "/coreteam/thiru-kumaran.png",
  },
  // {
  //   name: "John Sullivan",
  //   title: "Front End Developer",
  //   image: "/team/team-5.jpg",
  // },
  // {
  //   name: "John Sullivan",
  //   title: "Front End Developer",
  //   image: "/team/team-6.jpg",
  // },
  // {
  //   name: "John Sullivan",
  //   title: "Front End Developer",
  //   image: "/team/team-7.jpg",
  // },
  // {
  //   name: "John Sullivan",
  //   title: "Front End Developer",
  //   image: "/team/team-8.jpg",
  // },
];

// Services

export const service_list = [
  {
    title: "Performance Engineering",
    description:
      "Performance engineering encompasses the systematic design, development, and optimization of systems to ensure they meet desired performance standards. It involves analyzing, optimizing, and testing to enhance efficiency, reliability, and scalability.",
    feature_title: "Key System Performance Attributes",
    feature_content:
      "Maximizing System Performance and Resilience, Seamlessly Adapting to Growing Demands from Planning to Execution",
    type_header: "Testing strategies for high-traffic system loads",
    types: [
      {
        name: "Capacity Planning",
        description:
          "Evaluating infrastructure needs based on projected traffic patterns.",
        image: "/service/capacity-planninf-features.png",
      },
      {
        name: "Load Testing",
        description:
          "Simulating real-world loads to test systems under high traffic.",
        image: "/service/load-test-features.svg",
      },
      {
        name: "Performance Monitoring",
        description:
          "Ongoing analysis of system performance to ensure optimal operation.",
        image: "/service/performance-monitoring-features.png",
      },
      {
        name: "Performance optimization",
        description:
          "Optimizing systems to boost speed, efficiency, performance, and overall effectiveness.",
        image: "/service/performance-optimization-features.png",
      },
      {
        name: "Scalability Solutions",
        description:
          "Designing systems to scale seamlessly with increased demand.",
        image: "/service/scalability-solutions-features.png",
      },
    ],
    features: [
      {
        name: "High Processing Speed",
        description: "System processes tasks or transactions at a faster rate.",
        icon: <FcPositiveDynamic size={"30"} />,
      },
      {
        name: "Zero Failure Frequency",
        icon: <FcBullish size={"30"} />,
        description:
          "Rate of occurrence for system errors or failures are low.",
      },
      {
        name: "Efficient Resource Use",
        icon: <FcComboChart size={"30"} />,
        description:
          "Optimal utilization of system resources like CPU and memory.",
      },
      {
        icon: <FcSalesPerformance size={"30"} color={"#fff"} />,
        name: "Elevated Workload Handling",
        description:
          "System's capability to manage varying workloads effectively.",
      },
    ],
  },
  {
    title: "Performance Testing",
    type_header: "Testing key service types for system performance",
    feature_title: "Key System Performance Attributes",
    feature_content:
      "Discovering System Performance through Stress, Volume, Spike, Endurance, and Component-Level Testing to Reveal Strengths and Weaknesses.",
    types: [
      {
        name: "Stress testing",
        description:
          "Stress testing involves testing the system's performance beyond its capacity to determine its breaking point and identify any potential failures.",
      },
      {
        name: "Volume Testing",
        description:
          "Volume testing involves testing the system's performance with a large volume of data to determine its capacity and identify any performance issues related to data handling.",
      },
      {
        name: "Spike Testing",
        description:
          "Spike testing involves testing the system's performance under a sudden and extreme workload to determine its ability to handle unexpected spikes in user traffic.",
      },

      {
        name: "Endurance testing",
        description:
          "Endurance testing involves testing the system's performance over an extended period to determine its stability and identify any performance degradation over time.",
      },

      {
        name: "Component testing",
        description:
          "Testing individual system components, like databases or APIs, ensures optimal performance by identifying and addressing any issues at the component level.",
      },
    ],
    features: [
      {
        name: "Optimal Performance Assurance",
        icon: <FcPositiveDynamic size="30" />,
        description:
          "Performance Validation maintains high performance standards through rigorous testing.",
      },
      {
        name: "Precise Weakness Identification",
        icon: <FcBullish size="30" />,
        description:
          "Stability Verification pinpoints weaknesses with remarkable precision and accuracy.",
      },
      {
        name: "Sudden Surge Testing Precision",
        icon: <FcComboChart size="30" />,
        description:
          "Response Evaluation effectively tests sudden surges with precision.",
      },
      {
        icon: <FcSalesPerformance size="30" />,
        name: "Concurrent Handling Assurance",
        description:
          "High Parallel Operation Analysis ensures effective concurrent handling.",
      },
    ],
  },
  {
    title: "Chaos Engineering",
    feature_title: "Key System Performance Attributes",
    type_header: "Top Strategies for Evaluating System Resilience",
    feature_content:
      "Elevate system resilience testing, maximize automated testing, optimize chaos experiments, minimize risks.",
    types: [
      {
        name: "Fault Injection Testing",
        description:
          "Injecting faults, errors, or failures into a system assesses its resilience, uncovering weaknesses and informing potential areas for improvement and strengthening.",
      },
      {
        name: "Resource Exhaustion Testing",
        description:
          "Evaluating system resilience by intentionally depleting critical resources, such as CPU, memory, or disk space, to identify potential failure points.",
      },
      {
        name: "Resilience Consulting",
        description:
          "Evaluating how well a system can handle disruptions in the underlying infrastructure, including cloud services, servers, and data storage.",
      },
    ],
    features: [
      {
        name: "Boosted Resilience Assessment",
        icon: <FcPositiveDynamic size="30" />,
        description:
          "Strengthen system with injection tests for enhanced performance.",
      },
      {
        name: "Optimize Automated Testing Efficiency",
        icon: <FcBullish size="30" />,
        description: "Optimize chaos experiments with automated testing tools.",
      },
      {
        name: "Elevated Controlled Environment",
        icon: <FcComboChart size="30" />,
        description:
          "Minimize risks by testing in an advanced controlled environment.",
      },
      {
        icon: <FcSalesPerformance size="30" />,
        name: "Advanced Failure Response Analysis",
        description:
          "Analyze responses to failures for peak resilience improvement.",
      },
    ],
  },
  {
    title: "Cyber Security",

    feature_title: "Key System Performance Attributes",
    type_header: "Top Services for Strengthening Cyber Defenses",
    feature_content:
      "Elevate security, maximize penetration testing, optimize cyber-attack simulations, enhance incident response, advance compliance audits.",
    types: [
      {
        name: "Vulnerability Assessment",
        description: "Identifying security weaknesses in your system",
      },
      {
        name: "Penetration Testing",
        description: "Simulating cyber-attacks to test defences.",
      },
      {
        name: "Incident Response Planning",
        description: "Developing plans to counter cyber threats.",
      },
      {
        name: "Compliance Audits",
        description:
          "Ensuring adherence to relevant cybersecurity standards and regulations.",
      },

      {
        name: "Security Awareness",
        description: "Educating staff on cyber security best practices.",
      },
    ],
    features: [
      {
        name: "High Vulnerability Assessment",
        icon: <FcPositiveDynamic size="30" />,
        description:
          "Elevated identification of security weaknesses in your system.",
      },
      {
        name: "Optimize Penetration Testing Efficiency",
        icon: <FcBullish size="30" />,
        description: "Optimize cyber-attack simulations to test defenses.",
      },
      {
        name: "Superior Incident Response Planning",
        icon: <FcComboChart size="30" />,
        description: "Enhance strategies for responding to cyber threats.",
      },
      {
        name: "Advanced Compliance Audits",
        icon: <FcSalesPerformance size="30" />,
        description:
          "Boost cybersecurity standards and regulations compliance.",
      },
    ],
  },
];

export const service_faq = [
  {
    key: "Performance Engineering",
    questions: [
      {
        question:
          "Why is performance engineering important for software development?",
        answer:
          "Performance engineering is crucial because it helps identify and address performance issues early in the development cycle, ensuring that applications meet user expectations for speed, reliability, and scalability.",
      },
      {
        question: "What are the key components of performance engineering?",
        answer:
          "The key components of performance engineering include performance testing, profiling, monitoring, and optimization. These activities aim to assess, analyze, and enhance the performance of software applications.",
      },
      {
        question:
          "How does performance engineering differ from traditional testing methods?",
        answer:
          "Performance engineering goes beyond traditional testing methods by focusing on the overall performance of an application under various load conditions. It involves proactive measures to optimize performance rather than just detecting and fixing bugs.",
      },
      {
        question:
          "What significance does performance engineering hold for a website?",
        answer:
          "Performance engineering is crucial for websites as it directly influences user experience and business outcomes. Optimal performance ensures fast loading times, responsive interactions, and efficient handling of traffic, leading to higher engagement and conversions.",
      },
    ],
  },
  {
    key: "Performance Testing",
    questions: [
      {
        question: "Why is performance testing important?",
        answer:
          "Performance testing is essential for identifying and resolving performance issues before they impact end-users, ensuring optimal system performance, reliability, and user satisfaction.",
      },
      {
        question: "What are the different types of performance testing?",
        answer:
          "The main types of performance testing include load testing, stress testing, scalability testing, endurance testing, and spike testing, each focusing on different aspects of system performance under various conditions.",
      },
      {
        question: "When should performance testing be conducted?",
        answer:
          "Performance testing should be conducted throughout the software development lifecycle, from early stages to production, to proactively identify and address performance bottlenecks and ensure optimal system performance.",
      },
      {
        question: "What tools are used for performance testing?",
        answer:
          "There are various performance testing tools available, such as JMeter, LoadRunner, Gatling, and Apache Benchmark, each offering features for simulating different types of workloads, analyzing performance metrics, and identifying performance issues.",
      },
    ],
  },
  {
    key: "Chaos Engineering",
    questions: [
      {
        question: "Why is chaos engineering important?",
        answer:
          "Chaos engineering helps organizations identify vulnerabilities in their systems, improve overall resilience, and enhance readiness to withstand unexpected disruptions.",
      },
      {
        question: "How does chaos engineering work?",
        answer:
          "Chaos engineering involves deliberately injecting faults or disturbances into systems in a controlled manner to observe how they respond and identify weaknesses that could lead to failures.",
      },
      {
        question: "What are the benefits of chaos engineering?",
        answer:
          "Chaos engineering helps organizations build more robust and reliable systems, improve incident response capabilities, and enhance customer satisfaction by reducing downtime and mitigating the impact of failures.",
      },
      {
        question: "When should chaos engineering be implemented?",
        answer:
          "Chaos engineering should be implemented continuously throughout the software development lifecycle to proactively identify and address weaknesses in systems and ensure they can withstand unexpected challenges.",
      },
    ],
  },
  {
    key: "Cyber Security",
    questions: [
      {
        question: "Why is cybersecurity important?",
        answer:
          "Cybersecurity is important because it helps safeguard sensitive information, ensures the confidentiality, integrity, and availability of data, and mitigates risks posed by cyber threats.",
      },
      {
        question: "What are common cyber threats?",
        answer:
          "Common cyber threats include malware, phishing attacks, ransomware, DDoS attacks, insider threats, and social engineering, among others.",
      },
      {
        question:
          "How can individuals and organizations improve cybersecurity?",
        answer:
          "Individuals and organizations can improve cybersecurity by implementing strong passwords, using multi-factor authentication, keeping software updated, educating users about cyber risks, and implementing security measures such as firewalls and antivirus software.",
      },
      {
        question: "What are the consequences of a cyber breach?",
        answer:
          "The consequences of a cyber breach can include financial losses, damage to reputation, legal and regulatory penalties, disruption of operations, loss of customer trust, and potential data breaches leading to identity theft or fraud.",
      },
    ],
  },
];
// FAQ

export const faqQuestions = [
  {
    question:
      "What services do you offer for improving software performance and user experience?",
    answer:
      "We offer services such as predictive performance modeling, architecture evaluation, production performance assessment, and enterprise performance process assessment.",
  },
  {
    question:
      "How do I know if my business could benefit from your performance engineering services?",
    answer:
      " If your business is experiencing challenges with identifying performance bottlenecks or ensuring scalability, our performance engineering services could be beneficial for you.",
  },
  {
    question:
      "What types of security services do you provide to protect my software and data?",
    answer:
      "Innoura Technologies offers a range of performance testing services tailored to meet specific system needs and performance criteria. These services include load testing, stress testing, volume testing, scalability testing, component-level performance testing, spike testing, and endurance testing We offer services such as vulnerability assessment, penetration testing, incident response planning, compliance audits, and security awareness training.",
  },
  {
    question:
      " Can you explain how your Chaos Engineering services work and how they benefit businesses?",
    answer:
      " Chaos Engineering involves intentionally introducing faults or failures into a system to evaluate its resilience. It helps businesses identify weaknesses and ensure their systems can handle disruptions.",
  },
  {
    question:
      "What are the benefits of using your Shift Left Performance Testing platform?",
    answer:
      "Our Shift Left Performance Testing platform helps businesses detect performance issues early in the development process, leading to faster time-to-market and improved product quality.",
  },
  {
    question:
      "How can I request a consultation or demonstration of your performance engineering and testing solutions?",
    answer:
      " You can request a consultation or demonstration by filling out the contact form on our website or emailing us directly.",
  },
];
//blog data
const blogFeatureData = [
  {
    image:
      "/blog/enhancing-application-efficiency-through-continuous-profiling.jpg",
    type: "Design",

    header: "Enhancing Application Efficiency Through Continuous Profiling.",
    info: "In software development, high-performance apps are crucial. Stress testing uncovers weaknesses, enhancing overall performance.",

    profilePic: "/testimonial/6.jpg",
    author: "Rasiga Elagovan",
    data: "March 20, 2024",
    class: "bg-warning-soft",

    path: "enhancing-application-efficiency-through-continuous-profiling",

    readingTime: "2mins",
  },
  {
    image:
      "/blog/optimizing-java-performance-through-effective-gc-log-analysis.jpg",
    type: "Customer",

    header: "Optimizing Java Performance Through Effective GC Log Analysis.",
    info: "GC is vital in Java apps for memory management. Analyzing logs optimizes performance.",

    profilePic: "/testimonial/1.jpg",
    author: "Rasiga Elagovan",
    data: "March 24, 2024",
    class: "bg-primary-soft",

    path: "optimizing-java-performance-through-effective-gc-log-analysis",

    readingTime: "3mins",
  },
  {
    image:
      "/blog/performance-testing-techniques-for-high-quality-software-solutions.jpg",
    type: "Development",

    header:
      "Performance Testing Techniques for High-Quality Software Solutions",
    info: "In software development, ensuring top performance is essential. Continuous profiling provides insights.",

    profilePic: "/testimonial/3.jpg",
    author: "Rasiga Elagovan",
    data: "March 29, 2024",
    class: "bg-danger-soft",

    path: "performance-testing-techniques-for-high-quality-software-solutions",

    readingTime: "3mins",
  },
  {
    image:
      "/blog/understanding-deep-profile-solutions-for-better-performance.jpg",
    type: "Marketing",

    header: "Understanding Deep Profile Solutions for Better Performance",

    info: "In software development, understanding application behavior is crucial. Deep Profile Solutions offer insights.",

    profilePic: "/testimonial/4.jpg",
    author: "Rasiga Elagovan",
    data: "April 1, 2024",
    class: "bg-primary-soft",

    path: "understanding-deep-profile-solutions-for-better-performance",

    readingTime: "4mins",
  },
  {
    image:
      "/blog/the-importance-of-performance-testing-for-software-health.jpg",
    type: "UI/UX",

    header: "The Importance of Performance Testing for Software Health",

    info: "In software development, app health impacts user experience and operations. Testing ensures reliability.",

    profilePic: "/testimonial/5.jpg",
    author: "Rasiga Elagovan",
    data: "April 5, 2024",
    class: "bg-warning-soft",

    path: "the-importance-of-performance-testing-for-software-health",

    readingTime: "2mins",
  },
];
const blogFeatureData1 = [
  {
    image: "/java-profiler/blog-1.jpg",
    type: "Design",

    header:
      "In software gayu HIII, high-performance apps are vital. Stress tests reveal and improve weaknesses.",
    info: "In software development, high-performance apps are crucial. Stress testing uncovers weaknesses, enhancing overall performance.",

    profilePic: "/testimonial/6.jpg",
    author: "Rasiga Elagovan",
    data: "March 20, 2024",
    class: "bg-warning-soft",

    path: "performance-testing-techniques-for-high-quality-software-solutions",

    readingTime: "2mins",
  },
  {
    image: "/java-profiler/blog-2.jpg",
    type: "Customer",

    header:
      "GC is crucial for memory management. Log analysis boosts performance.",
    info: "GC is vital in Java apps for memory management. Analyzing logs optimizes performance.",

    profilePic: "/testimonial/1.jpg",
    author: "Rasiga Elagovan",
    data: "March 24, 2024",
    class: "bg-primary-soft",

    path: "optimizing-java-performance-through-effective-gc-log-analysis",

    readingTime: "3mins",
  },
  {
    image: "/java-profiler/blog-3.jpg",
    type: "Development",

    header:
      "Maximizing Software Performance with Datadog's Continuous Profiling",
    info: "In software development, ensuring top performance is essential. Continuous profiling provides insights.",

    profilePic: "/testimonial/3.jpg",
    author: "Rasiga Elagovan",
    data: "March 29, 2024",
    class: "bg-danger-soft",

    path: "enhancing-application-efficiency-through-continuous-profiling",

    readingTime: "3mins",
  },
  {
    image:
      "/blog/understanding-deep-profile-solutions-for-better-performance.jpg",
    type: "Marketing",

    header:
      "Evaluating Software Health: The Role of Performance Testing Techniques",

    info: "In software development, understanding application behavior is crucial. Deep Profile Solutions offer insights.",

    profilePic: "/testimonial/4.jpg",
    author: "Rasiga Elagovan",
    data: "April 1, 2024",
    class: "bg-primary-soft",

    path: "the-importance-of-performance-testing-for-software-health",

    readingTime: "4mins",
  },
  {
    image:
      "/blog/the-importance-of-performance-testing-for-software-health.jpg",
    type: "UI/UX",

    header:
      "  Maximizing Software Performance with Deep Profile Solutions and Profiling Analytics",

    info: "In software development, app health impacts user experience and operations. Testing ensures reliability.",

    profilePic: "/testimonial/5.jpg",
    author: "Rasiga Elagovan",
    data: "April 5, 2024",
    class: "bg-warning-soft",

    path: "understanding-deep-profile-solutions-for-better-performance",

    readingTime: "2mins",
  },
];

//career data
const careerJobCard = [
  {
    type: "Remote - Full Time",
    position: "Developer",
    title: "Jr Frontend Developer",
    className: "bg-primary-soft text-primary",
    listItem: [
      {
        media: "Google",
        location: "London, UK",
        salary: "$35-$45k",
      },
    ],
  },
  {
    type: "Remote - Full Time",
    position: "Designer",
    title: "UI/UX and Product Designer",
    className: "bg-danger-soft text-danger",
    listItem: [
      {
        media: "Figma",
        location: "San Francissco",
        salary: "$25-$35k",
      },
    ],
  },
  {
    type: "Full Time",
    position: "Manager",
    title: "Senior Office Manager",
    className: "bg-success-soft text-success",
    listItem: [
      {
        media: "Dribble",
        location: "California",
        salary: "$55-$65k",
      },
    ],
  },
  {
    type: "Remote",
    position: "Developer",
    title: "Senior Backend Developer",

    listItem: [
      {
        media: "Slack",
        location: "United State US",
        salary: "$55-$62k",
      },
    ],
  },
];

//help center data
const helpCenterFaqDetails = [
  {
    title: "All Support Articles",
    target: "support-tab-1",
    class: "show active",
    listItem: [
      {
        header: "What is the monthly cost of your app?",
        desc: "Credibly evisculate mission-critical products before quality e-services. Intrinsicly evisculate e-business best practices productivate standardized convergence...",
        href: "/help-center-single",
      },
      {
        header: "Do you have any local branches?",
        desc: "Credibly evisculate mission-critical products before quality e-services. Intrinsicly evisculate e-business best practices productivate standardized convergence...",
        href: "/help-center-single",
      },
      {
        header: "What do I need to create an account?",
        desc: "Credibly evisculate mission-critical products before quality e-services. Intrinsicly evisculate e-business best practices productivate standardized convergence...",
        href: "/help-center-single",
      },
      {
        header: "Are you open for new podcast guests?",
        desc: "Credibly evisculate mission-critical products before quality e-services. Intrinsicly evisculate e-business best practices productivate standardized convergence...",
        href: "/help-center-single",
      },
      {
        header: "When is the upcoming annual event?",
        desc: "Credibly evisculate mission-critical products before quality e-services. Intrinsicly evisculate e-business best practices productivate standardized convergence...",
        href: "/help-center-single",
      },
      {
        header: "What is the monthly cost of your app?",
        desc: "Credibly evisculate mission-critical products before quality e-services. Intrinsicly evisculate e-business best practices productivate standardized convergence...",
        href: "/help-center-single",
      },
      {
        header: "Do you offer refunds for the subscriptions?",
        desc: "Credibly evisculate mission-critical products before quality e-services. Intrinsicly evisculate e-business best practices productivate standardized convergence...",
        href: "/help-center-single",
      },
      {
        header: "What’s inside the Facebook community?",
        desc: "Credibly evisculate mission-critical products before quality e-services. Intrinsicly evisculate e-business best practices productivate standardized convergence...",
        href: "/help-center-single",
      },
      {
        header: "How often is there a subscribers stream?",
        desc: "Credibly evisculate mission-critical products before quality e-services. Intrinsicly evisculate e-business best practices productivate standardized convergence...",
        href: "/help-center-single",
      },
      {
        header: "What certifications does Agency has?",
        desc: "Credibly evisculate mission-critical products before quality e-services. Intrinsicly evisculate e-business best practices productivate standardized convergence...",
        href: "/help-center-single",
      },
    ],
  },

  {
    title: "Payments Query",
    target: "support-tab-2",
    listItem: [
      {
        header: "Do you offer refunds for the subscriptions?",
        desc: "Credibly evisculate mission-critical with high standards in e-markets. Intrinsicly evisculate e-business best practices productivate standardized convergence...",
        href: "/help-center-single",
      },
      {
        header: "What is the monthly cost of your app?",
        desc: "Credibly evisculate mission-critical products before quality e-services. Intrinsicly evisculate e-business best practices productivate standardized convergence...",
        href: "/help-center-single",
      },
      {
        header: "Do you have any local branches?",
        desc: "Credibly evisculate mission-critical products before quality e-services. Intrinsicly evisculate e-business best practices productivate standardized convergence...",
        href: "/help-center-single",
      },
      {
        header: "What do I need to create an account?",
        desc: "Credibly evisculate mission-critical products before quality e-services. Intrinsicly evisculate e-business best practices productivate standardized convergence...",
        href: "/help-center-single",
      },
      {
        header: "Are you open for new podcast guests?",
        desc: "Credibly evisculate mission-critical products before quality e-services. Intrinsicly evisculate e-business best practices productivate standardized convergence...",
        href: "/help-center-single",
      },
      {
        header: "When is the upcoming annual event?",
        desc: "Credibly evisculate mission-critical products before quality e-services. Intrinsicly evisculate e-business best practices productivate standardized convergence...",
        href: "/help-center-single",
      },
      {
        header: "What is the monthly cost of your app?",
        desc: "Credibly evisculate mission-critical products before quality e-services. Intrinsicly evisculate e-business best practices productivate standardized convergence...",
        href: "/help-center-single",
      },
      {
        header: "What’s inside the Facebook community?",
        desc: "Credibly evisculate mission-critical products before quality e-services. Intrinsicly evisculate e-business best practices productivate standardized convergence...",
        href: "/help-center-single",
      },
      {
        header: "What is the monthly cost of your app?",
        desc: "Credibly evisculate mission-critical products before quality e-services. Intrinsicly evisculate e-business best practices productivate standardized convergence...",
        href: "/help-center-single",
      },
      {
        header: "What is the monthly cost of your app?",
        desc: "Credibly evisculate mission-critical products before quality e-services. Intrinsicly evisculate e-business best practices productivate standardized convergence...",
        href: "/help-center-single",
      },
    ],
  },

  {
    title: "Setup or Installment",
    target: "support-tab-3",
    listItem: [
      {
        header: "What is the monthly cost of your app?",
        desc: "Credibly evisculate mission-critical products before quality e-services. Intrinsicly evisculate e-business best practices productivate standardized convergence...",
        href: "/help-center-single",
      },
      {
        header: "Do you have any local branches?",
        desc: "Credibly evisculate mission-critical products before quality e-services. Intrinsicly evisculate e-business best practices productivate standardized convergence...",
        href: "/help-center-single",
      },
      {
        header: "What do I need to create an account?",
        desc: "Credibly evisculate mission-critical products before quality e-services. Intrinsicly evisculate e-business best practices productivate standardized convergence...",
        href: "/help-center-single",
      },
      {
        header: "Are you open for new podcast guests?",
        desc: "Credibly evisculate mission-critical products before quality e-services. Intrinsicly evisculate e-business best practices productivate standardized convergence...",
        href: "/help-center-single",
      },
      {
        header: "When is the upcoming annual event?",
        desc: "Credibly evisculate mission-critical products before quality e-services. Intrinsicly evisculate e-business best practices productivate standardized convergence...",
        href: "/help-center-single",
      },
      {
        header: "What is the monthly cost of your app?",
        desc: "Credibly evisculate mission-critical products before quality e-services. Intrinsicly evisculate e-business best practices productivate standardized convergence...",
        href: "/help-center-single",
      },
      {
        header: "Do you offer refunds for the subscriptions?",
        desc: "Credibly evisculate mission-critical products before quality e-services. Intrinsicly evisculate e-business best practices productivate standardized convergence...",
        href: "/help-center-single",
      },
      {
        header: "What’s inside the Facebook community?",
        desc: "Credibly evisculate mission-critical products before quality e-services. Intrinsicly evisculate e-business best practices productivate standardized convergence...",
        href: "/help-center-single",
      },
      {
        header: "How often is there a subscribers stream?",
        desc: "Credibly evisculate mission-critical products before quality e-services. Intrinsicly evisculate e-business best practices productivate standardized convergence...",
        href: "/help-center-single",
      },
      {
        header: "What certifications does Agency has?",
        desc: "Credibly evisculate mission-critical products before quality e-services. Intrinsicly evisculate e-business best practices productivate standardized convergence...",
        href: "/help-center-single",
      },
    ],
  },
  {
    title: "Technical Support",
    target: "support-tab-4",
    listItem: [
      {
        header: "What is the monthly cost of your app?",
        desc: "Credibly evisculate mission-critical products before quality e-services. Intrinsicly evisculate e-business best practices productivate standardized convergence...",
        href: "/help-center-single",
      },
      {
        header: "Do you have any local branches?",
        desc: "Credibly evisculate mission-critical products before quality e-services. Intrinsicly evisculate e-business best practices productivate standardized convergence...",
        href: "/help-center-single",
      },
      {
        header: "What do I need to create an account?",
        desc: "Credibly evisculate mission-critical products before quality e-services. Intrinsicly evisculate e-business best practices productivate standardized convergence...",
        href: "/help-center-single",
      },
      {
        header: "Are you open for new podcast guests?",
        desc: "Credibly evisculate mission-critical products before quality e-services. Intrinsicly evisculate e-business best practices productivate standardized convergence...",
        href: "/help-center-single",
      },
      {
        header: "When is the upcoming annual event?",
        desc: "Credibly evisculate mission-critical products before quality e-services. Intrinsicly evisculate e-business best practices productivate standardized convergence...",
        href: "/help-center-single",
      },
      {
        header: "What is the monthly cost of your app?",
        desc: "Credibly evisculate mission-critical products before quality e-services. Intrinsicly evisculate e-business best practices productivate standardized convergence...",
        href: "/help-center-single",
      },
      {
        header: "Do you offer refunds for the subscriptions?",
        desc: "Credibly evisculate mission-critical products before quality e-services. Intrinsicly evisculate e-business best practices productivate standardized convergence...",
        href: "/help-center-single",
      },
      {
        header: "What’s inside the Facebook community?",
        desc: "Credibly evisculate mission-critical products before quality e-services. Intrinsicly evisculate e-business best practices productivate standardized convergence...",
        href: "/help-center-single",
      },
      {
        header: "How often is there a subscribers stream?",
        desc: "Credibly evisculate mission-critical products before quality e-services. Intrinsicly evisculate e-business best practices productivate standardized convergence...",
        href: "/help-center-single",
      },
      {
        header: "What certifications does Agency has?",
        desc: "Credibly evisculate mission-critical products before quality e-services. Intrinsicly evisculate e-business best practices productivate standardized convergence...",
        href: "/help-center-single",
      },
    ],
  },
  {
    title: "Retailers & Customer",
    target: "support-tab-5",
    listItem: [
      {
        header: "What is the monthly cost of your app?",
        desc: "Credibly evisculate mission-critical products before quality e-services. Intrinsicly evisculate e-business best practices productivate standardized convergence...",
        href: "/help-center-single",
      },
      {
        header: "Do you have any local branches?",
        desc: "Credibly evisculate mission-critical products before quality e-services. Intrinsicly evisculate e-business best practices productivate standardized convergence...",
        href: "/help-center-single",
      },
      {
        header: "What do I need to create an account?",
        desc: "Credibly evisculate mission-critical products before quality e-services. Intrinsicly evisculate e-business best practices productivate standardized convergence...",
        href: "/help-center-single",
      },
      {
        header: "Are you open for new podcast guests?",
        desc: "Credibly evisculate mission-critical products before quality e-services. Intrinsicly evisculate e-business best practices productivate standardized convergence...",
        href: "/help-center-single",
      },
      {
        header: "When is the upcoming annual event?",
        desc: "Credibly evisculate mission-critical products before quality e-services. Intrinsicly evisculate e-business best practices productivate standardized convergence...",
        href: "/help-center-single",
      },
      {
        header: "What is the monthly cost of your app?",
        desc: "Credibly evisculate mission-critical products before quality e-services. Intrinsicly evisculate e-business best practices productivate standardized convergence...",
        href: "/help-center-single",
      },
      {
        header: "Do you offer refunds for the subscriptions?",
        desc: "Credibly evisculate mission-critical products before quality e-services. Intrinsicly evisculate e-business best practices productivate standardized convergence...",
        href: "/help-center-single",
      },
      {
        header: "What’s inside the Facebook community?",
        desc: "Credibly evisculate mission-critical products before quality e-services. Intrinsicly evisculate e-business best practices productivate standardized convergence...",
        href: "/help-center-single",
      },
      {
        header: "How often is there a subscribers stream?",
        desc: "Credibly evisculate mission-critical products before quality e-services. Intrinsicly evisculate e-business best practices productivate standardized convergence...",
        href: "/help-center-single",
      },
      {
        header: "What certifications does Agency has?",
        desc: "Credibly evisculate mission-critical products before quality e-services. Intrinsicly evisculate e-business best practices productivate standardized convergence...",
        href: "/help-center-single",
      },
    ],
  },
  {
    title: "Security Issues",
    target: "support-tab-6",
    listItem: [
      {
        header: "What is the monthly cost of your app?",
        desc: "Credibly evisculate mission-critical products before quality e-services. Intrinsicly evisculate e-business best practices productivate standardized convergence...",
        href: "/help-center-single",
      },
      {
        header: "Do you have any local branches?",
        desc: "Credibly evisculate mission-critical products before quality e-services. Intrinsicly evisculate e-business best practices productivate standardized convergence...",
        href: "/help-center-single",
      },
      {
        header: "What do I need to create an account?",
        desc: "Credibly evisculate mission-critical products before quality e-services. Intrinsicly evisculate e-business best practices productivate standardized convergence...",
        href: "/help-center-single",
      },
      {
        header: "Are you open for new podcast guests?",
        desc: "Credibly evisculate mission-critical products before quality e-services. Intrinsicly evisculate e-business best practices productivate standardized convergence...",
        href: "/help-center-single",
      },
      {
        header: "When is the upcoming annual event?",
        desc: "Credibly evisculate mission-critical products before quality e-services. Intrinsicly evisculate e-business best practices productivate standardized convergence...",
        href: "/help-center-single",
      },
      {
        header: "What is the monthly cost of your app?",
        desc: "Credibly evisculate mission-critical products before quality e-services. Intrinsicly evisculate e-business best practices productivate standardized convergence...",
        href: "/help-center-single",
      },
      {
        header: "Do you offer refunds for the subscriptions?",
        desc: "Credibly evisculate mission-critical products before quality e-services. Intrinsicly evisculate e-business best practices productivate standardized convergence...",
        href: "/help-center-single",
      },
      {
        header: "What’s inside the Facebook community?",
        desc: "Credibly evisculate mission-critical products before quality e-services. Intrinsicly evisculate e-business best practices productivate standardized convergence...",
        href: "/help-center-single",
      },
      {
        header: "How often is there a subscribers stream?",
        desc: "Credibly evisculate mission-critical products before quality e-services. Intrinsicly evisculate e-business best practices productivate standardized convergence...",
        href: "/help-center-single",
      },
      {
        header: "What certifications does Agency has?",
        desc: "Credibly evisculate mission-critical products before quality e-services. Intrinsicly evisculate e-business best practices productivate standardized convergence...",
        href: "/help-center-single",
      },
    ],
  },
  {
    title: "Brand Creation",
    target: "support-tab-7",
    listItem: [
      {
        header: "What is the monthly cost of your app?",
        desc: "Credibly evisculate mission-critical products before quality e-services. Intrinsicly evisculate e-business best practices productivate standardized convergence...",
        href: "/help-center-single",
      },
      {
        header: "Do you have any local branches?",
        desc: "Credibly evisculate mission-critical products before quality e-services. Intrinsicly evisculate e-business best practices productivate standardized convergence...",
        href: "/help-center-single",
      },
      {
        header: "What do I need to create an account?",
        desc: "Credibly evisculate mission-critical products before quality e-services. Intrinsicly evisculate e-business best practices productivate standardized convergence...",
        href: "/help-center-single",
      },
      {
        header: "Are you open for new podcast guests?",
        desc: "Credibly evisculate mission-critical products before quality e-services. Intrinsicly evisculate e-business best practices productivate standardized convergence...",
        href: "/help-center-single",
      },
      {
        header: "When is the upcoming annual event?",
        desc: "Credibly evisculate mission-critical products before quality e-services. Intrinsicly evisculate e-business best practices productivate standardized convergence...",
        href: "/help-center-single",
      },
      {
        header: "What is the monthly cost of your app?",
        desc: "Credibly evisculate mission-critical products before quality e-services. Intrinsicly evisculate e-business best practices productivate standardized convergence...",
        href: "/help-center-single",
      },
      {
        header: "Do you offer refunds for the subscriptions?",
        desc: "Credibly evisculate mission-critical products before quality e-services. Intrinsicly evisculate e-business best practices productivate standardized convergence...",
        href: "/help-center-single",
      },
      {
        header: "What’s inside the Facebook community?",
        desc: "Credibly evisculate mission-critical products before quality e-services. Intrinsicly evisculate e-business best practices productivate standardized convergence...",
        href: "/help-center-single",
      },
      {
        header: "How often is there a subscribers stream?",
        desc: "Credibly evisculate mission-critical products before quality e-services. Intrinsicly evisculate e-business best practices productivate standardized convergence...",
        href: "/help-center-single",
      },
      {
        header: "What certifications does Agency has?",
        desc: "Credibly evisculate mission-critical products before quality e-services. Intrinsicly evisculate e-business best practices productivate standardized convergence...",
        href: "/help-center-single",
      },
    ],
  },
  {
    title: "Legal Support",
    target: "support-tab-8",
    listItem: [
      {
        header: "What is the monthly cost of your app?",
        desc: "Credibly evisculate mission-critical products before quality e-services. Intrinsicly evisculate e-business best practices productivate standardized convergence...",
        href: "/help-center-single",
      },
      {
        header: "Do you have any local branches?",
        desc: "Credibly evisculate mission-critical products before quality e-services. Intrinsicly evisculate e-business best practices productivate standardized convergence...",
        href: "/help-center-single",
      },
      {
        header: "What do I need to create an account?",
        desc: "Credibly evisculate mission-critical products before quality e-services. Intrinsicly evisculate e-business best practices productivate standardized convergence...",
        href: "/help-center-single",
      },
      {
        header: "Are you open for new podcast guests?",
        desc: "Credibly evisculate mission-critical products before quality e-services. Intrinsicly evisculate e-business best practices productivate standardized convergence...",
        href: "/help-center-single",
      },
      {
        header: "When is the upcoming annual event?",
        desc: "Credibly evisculate mission-critical products before quality e-services. Intrinsicly evisculate e-business best practices productivate standardized convergence...",
        href: "/help-center-single",
      },
      {
        header: "What is the monthly cost of your app?",
        desc: "Credibly evisculate mission-critical products before quality e-services. Intrinsicly evisculate e-business best practices productivate standardized convergence...",
        href: "/help-center-single",
      },
      {
        header: "Do you offer refunds for the subscriptions?",
        desc: "Credibly evisculate mission-critical products before quality e-services. Intrinsicly evisculate e-business best practices productivate standardized convergence...",
        href: "/help-center-single",
      },
      {
        header: "What’s inside the Facebook community?",
        desc: "Credibly evisculate mission-critical products before quality e-services. Intrinsicly evisculate e-business best practices productivate standardized convergence...",
        href: "/help-center-single",
      },
      {
        header: "How often is there a subscribers stream?",
        desc: "Credibly evisculate mission-critical products before quality e-services. Intrinsicly evisculate e-business best practices productivate standardized convergence...",
        href: "/help-center-single",
      },
      {
        header: "What certifications does Agency has?",
        desc: "Credibly evisculate mission-critical products before quality e-services. Intrinsicly evisculate e-business best practices productivate standardized convergence...",
        href: "/help-center-single",
      },
    ],
  },
];

//desktop app integration two
const brandName = [
  {
    image: "/integations/airbnb.png",
    brand: "Airbnb",
  },
  {
    image: "/integations/figma.png",
    brand: "Figma",
  },
  {
    image: "/integations/facebook.png",
    brand: "Facebook",
  },
  {
    image: "/integations/sales-force.png",
    brand: "Sales Force",
  },
  {
    image: "/integations/atlassian.png",
    brand: "Atlassion",
  },
  {
    image: "/integations/dropbox-2.png",
    brand: "Dropbox",
  },
  {
    image: "/integations/dynamic-365.png",
    brand: "Dynamic-365",
  },
  {
    image: "/integations/erecruiter.png",
    brand: "Erecruiter",
  },
  {
    image: "/integations/evernote.png",
    brand: "Evernote",
  },
  {
    image: "/integations/google-icon.png",
    brand: "Google",
  },
  {
    image: "/integations/slack.png",
    brand: "Slack",
  },
  {
    image: "/integations/google-analytics.png",
    brand: "Google Analytics",
  },
  {
    image: "/integations/google-drive.png",
    brand: "Google Drive",
  },
  {
    image: "/integations/hubspot.png",
    brand: "Hubspot",
  },
  {
    image: "/integations/instagram.png",
    brand: "Instagram",
  },
  {
    image: "/integations/linkedin.png",
    brand: "Linkedin",
  },
  {
    image: "/integations/mailchimp.png",
    brand: "Mailchimp",
  },
  {
    image: "/integations/marekto.png",
    brand: "Merekto",
  },
];
//Service IT
const ItServiceData = [
  {
    serviceImg: "/service/coding.png",
    serviceTitle: "Web Development",
    serviceDesc:
      "There are many variations of the passages of Lorem Ipsum is an available the done.",
    className: "border-bottom border-end",
  },
  {
    serviceImg: "/service/app-development.png",
    serviceTitle: "App Development",
    serviceDesc:
      "There are many variations of the passages of Lorem Ipsum is an available the done.",
    className: "border-bottom border-end",
  },
  {
    serviceImg: "/service/shield.png",
    serviceTitle: "Data Security",
    serviceDesc:
      "There are many variations of the passages of Lorem Ipsum is an available the done.",
    className: "border-bottom",
  },
  {
    serviceImg: "/service/curve.png",
    serviceTitle: "UI/UX Development",
    serviceDesc:
      "There are many variations of the passages of Lorem Ipsum is an available the done.",
    className: "border-end",
  },
  {
    serviceImg: "/service/graphic-design.png",
    serviceTitle: "Graphics Design",
    serviceDesc:
      "There are many variations of the passages of Lorem Ipsum is an available the done.",
    className: "border-end",
  },
  {
    serviceImg: "/service/promotion.png",
    serviceTitle: "Digital Marketing",
    serviceDesc:
      "There are many variations of the passages of Lorem Ipsum is an available the done.",
    className: "",
  },
];
const testimonialFourData = [
  {
    quoate:
      "You don’t have to be constantly searching the web to get price updates. Just use our coin calculator and simply get the desired result with a simple click.",
    authorAvatar: "/testimonial/app-testimonial-1.png",
    authorName: "Noah L. Paulsen",
    quoateDate: "Feb 19, 2022",
  },
  {
    quoate:
      "You don’t have to be constantly searching the web to get price updates. Just use our coin calculator and simply get the desired result with a simple click.",
    authorAvatar: "/testimonial/app-testimonial-2.png",
    authorName: "Noah L. Paulsen",
    quoateDate: "Feb 19, 2022",
  },
  {
    quoate:
      "You don’t have to be constantly searching the web to get price updates. Just use our coin calculator and simply get the desired result with a simple click.",
    authorAvatar: "/testimonial/app-testimonial-3.png",
    authorName: "Ariya Stark",
    quoateDate: "June 24, 2022",
  },
];
const cryptoBlogData = [
  {
    blogThumb: "/cbl-1.png",
    blogTitle: "How Filecoin is Up in a Week Could Take Care",
    blogExerpt:
      "Words combined with a handful of model to generate which looks reasonable.",
    authorAvatar: "/testimonial/app-testimonial-1.png",
    authorName: "St Adward",
    postDate: "Feb 19, 2022",
  },
  {
    blogThumb: "/cbl-2.png",
    blogTitle: "How Filecoin is Up in a Week Could Take Care",
    blogExerpt:
      "Words combined with a handful of model to generate which looks reasonable.",
    authorAvatar: "/testimonial/app-testimonial-2.png",
    authorName: "St Adward",
    postDate: "Feb 19, 2022",
  },
  {
    blogThumb: "/cbl-3.png",
    blogTitle: "How Filecoin is Up in a Week Could Take Care",
    blogExerpt:
      "Words combined with a handful of model to generate which looks reasonable.",
    authorAvatar: "/testimonial/app-testimonial-3.png",
    authorName: "St Adward",
    postDate: "Feb 19, 2022",
  },
];
const cyberBlogData = [
  {
    blogThumb: "/blog/c-blog-1.jpg",
    postAuthor: "Admin",
    postDate: "April 25, 2022",
    title: "The Steps to GainingPrivileged Access Security",
    linkText: "Read more",
  },
  {
    blogThumb: "/blog/c-blog-2.jpg",
    postAuthor: "Admin",
    postDate: "April 25, 2022",
    title: "Protect Your Workplace FromCyber Attacks",
    linkText: "Read more",
  },
  {
    blogThumb: "/blog/c-blog-3.jpg",
    postAuthor: "Admin",
    postDate: "April 25, 2022",
    title: "Mid-Market Businesses, Don’tSmall about Security",
    linkText: "Read more",
  },
];

const insuranceBrands = [
  {
    url: "/clients/2.svg",
  },
  {
    url: "/clients/3.svg",
  },
  {
    url: "/clients/4.svg",
  },
  {
    url: "/clients/5.svg",
  },
  {
    url: "/clients/6.svg",
  },
  {
    url: "/clients/7.svg",
  },
  {
    url: "/clients/8.svg",
  },
];

const insuranceGallery = [
  {
    url: "/insurance/01.jpg",
  },
  {
    url: "/insurance/01.jpg",
  },
  {
    url: "/insurance/01.jpg",
  },
  {
    url: "/insurance/01.jpg",
  },
  {
    url: "/insurance/01.jpg",
  },
  {
    url: "/insurance/01.jpg",
  },
  {
    url: "/insurance/01.jpg",
  },
  {
    url: "/insurance/01.jpg",
  },
];

export {
  offcanvasMenuData,
  cyberBlogData,
  cryptoBlogData,
  testimonialFourData,
  ItServiceData,
  IconBoxData,
  FaqOneData,
  TestimonialData,
  TestimonialOneData,
  registerTestimonial,
  registerTestimonialTarget,
  navHomeOne,
  navHomeTwo,
  navCompanyLinks,
  navCompanyPage,
  footerPrimaryPages,
  footerPages,
  footerTemplate,
  testimonialOne,
  testimonialAuthor,
  pricingData,
  integrationOneLeft,
  integrationOneRight,
  integrationFeature,
  ourTeam,
  blogFeatureData,
  careerJobCard,
  helpCenterFaqDetails,
  brandName,
  insuranceBrands,
  insuranceGallery,
  blogFeatureData1,
};

/* ===== EDIT YOUR CONTENT HERE (only this file) ===== */

const EDUCATION = [
  { tag:"UNDERGRADUATE STUDY", meta:"CURRENT", title:"Bangladesh Army International University of Science & Technology", text:"B.Sc. in CSE. Learning programming, systems, software and engineering fundamentals.", link:"https://baiust.ac.bd/", linkText:"Visit BAIUST", logo:"🎓", logoImage:"https://upload.wikimedia.org/wikipedia/commons/f/fc/Cropped-BAIUST-logo-1.png", back:"B.Sc. in CSE · Level 3 · Term II" },
  { tag:"PYTHON TRAINING", meta:"2024", title:"Introductory Computing and Python Workshop", text:"Introductory computing and Python training through BAIUST Computer Club.", link:"https://bcc.baiust.ac.bd/", linkText:"Visit Computer Club", logo:"📜", logoImage:"https://requinbd.com/public/backend/collaborators/1758649348_290234497_3079992522262853_808118846081967215_n%20-%20Asif%20Mahmud.jpg", back:"Certificate of Appreciation · 2024" },
  { tag:"HIGHER SECONDARY (HSC)", meta:"GPA 5.00", title:"Ibn Taimiya School & College, Cumilla", text:"Higher Secondary Certificate (HSC) · Science · GPA 5.00", link:"https://itsc.edu.bd/", linkText:"Visit College", logo:"🏫", logoImage:"", back:"College · Science · GPA 5.00" }
];

const SNAPSHOT = [
  { label:"INSTITUTION", value:"BAIUST", text:"Bangladesh Army International University of Science & Technology" },
  { label:"DEGREE", value:"B.Sc. in CSE", text:"Faculty of Electrical & Computer Engineering" },
  { label:"STUDY PROGRESS", value:"Sixth Semester", text:"Level 3 · Term II" },
  { label:"HIGHER SECONDARY RESULT", value:"GPA 5.00", text:"Ibn Taimiya School & College, Cumilla" },
  { label:"PYTHON TRAINING", value:"Basic Python", text:"2024 · Certificate of Appreciation" },
  { label:"LOCATION & CONTACT", value:"CUMILLA", text:"5/1 Rajapara,SODOR DOKKHIN,CUMILLA· 01309786773" }
];

const LEARNING = [
  { n:"01", kick:"CODING", icon:"⌘", title:"Coding and Computational Thinking",
    text:"Computing fundamentals, structured and object-oriented programming, data structures, algorithm analysis and theory of computation.",
    chips:["C programming","Structured programming","Object-oriented programming","Data structures","Algorithm analysis","Computational thinking","Formal models of computation"],
    codes:[
      ["CSE 112","Introduction to Computing Sessional"],
      ["CSE 121","Structured Programming Language"],
      ["CSE 122","Structured Programming Language Sessional"],
      ["CSE 211","Data Structures"],
      ["CSE 212","Data Structures Sessional"],
      ["CSE 213","Object Oriented Programming Language"],
      ["CSE 214","Object Oriented Programming Language Sessional"],
      ["CSE 221","Computer Algorithms and Complexity"],
      ["CSE 222","Computer Algorithms and Complexity Sessional"],
      ["CSE 319","Theory of Computation"]
    ] },
  { n:"02", kick:"SOFTWARE DEVELOPMENT", icon:"▤", title:"Building Software and Managing Data",
    text:"Database design, SQL, software engineering processes, requirements and design patterns.",
    chips:["SQL","DBMS","Requirements","Design patterns"],
    codes:[["CSE 313","Database Management System"],["CSE 317","Software Engineering and Design Patterns"]] },
  { n:"03", kick:"COMPUTER SYSTEMS", icon:"≡", title:"How Computers and Networks Work",
    text:"Digital logic, operating systems, computer architecture and networks.",
    chips:["Digital logic","Operating systems","Architecture","Networks"],
    codes:[["CSE 223","Digital Logic Design"],["CSE 311","Operating System"],["EEE 121","Electronic Devices and Circuits"]] },
  { n:"04", kick:"SUPPORTING SUBJECTS", icon:"∑", title:"Quantitative Skills and Communication",
    text:"Calculus, statistics, language development and engineering support courses.",
    chips:["Calculus","Statistics","English","Physics"],
    codes:[["MATH 111","MATH I (Differential Calculus, Integral Calculus and Matrix)"],["PHY 121","Physics I"],["CSE 113","Discrete Mathematics"]] }
];

const COURSEWORK = [
  {
    sem: "First Semester",
    level: "Level 1 · Term I",
    list: [
      ["CSE 113","Discrete Mathematics",3],
      ["CSE 112","Introduction to Computing Sessional",1.5],
      ["CHEM 111","Chemistry",3],
      ["CHEM 112","Chemistry Sessional",1],
      ["ENG 111","English Reading and Speaking",2],
      ["MATH 111","MATH I (Differential Calculus, Integral Calculus and Matrix)",3],
      ["EEE 111","Electrical Circuit Analysis",3],
      ["EEE 112","Electrical Circuit Analysis Sessional",1.5]
    ]
  },
  {
    sem: "Second Semester",
    level: "Level 1 · Term II",
    list: [
      ["CSE 121","Structured Programming Language",3],
      ["CSE 122","Structured Programming Language Sessional",1.5],
      ["GED 121","History of the Emergence of Bangladesh",2],
      ["ENG 121","English Writing and Listening",3],
      ["MATH 121","MATH II (Vector Analysis, Linear Algebra, Coordinate Geometry and Fourier Analysis)",3],
      ["EEE 121","Electronic Devices and Circuits",3],
      ["EEE 122","Electronic Devices and Circuits Sessional",1.5],
      ["PHY 121","Physics I",3],
      ["PHY 124","Basic Physics Sessional",1]
    ]
  },
  {
    sem: "Third Semester",
    level: "Level 2 · Term I",
    list: [
      ["CSE 211","Data Structures",3],
      ["CSE 212","Data Structures Sessional",1.5],
      ["CSE 213","Object Oriented Programming Language",3],
      ["CSE 214","Object Oriented Programming Language Sessional",1.5],
      ["MATH 211","MATH III (Differential Equations, Complex Variables and Laplace Transforms)",3],
      ["PHY 211","Physics II",3],
      ["HUM 211","Bangla Language",2],
      ["GED 211","Finance and Investment",3]
    ]
  },
  {
    sem: "Fourth Semester",
    level: "Level 2 · Term II",
    list: [
      ["CSE 221","Computer Algorithms and Complexity",3],
      ["CSE 222","Computer Algorithms and Complexity Sessional",1.5],
      ["CSE 223","Digital Logic Design",3],
      ["CSE 224","Digital Logic Design Sessional",1.5],
      ["CSE 225","Numerical Methods",3],
      ["CSE 226","Numerical Methods Sessional",1],
      ["MATH 221","MATH IV (Probability and Statistics)",3],
      ["GED 221","Engineering Economics",3]
    ]
  },
  {
    sem: "Fifth Semester",
    level: "Level 3 · Term I",
    list: [
      ["CSE 311","Operating System",3],
      ["CSE 312","Operating System Sessional",1],
      ["CSE 313","Database Management System",3],
      ["CSE 314","Database Management System Sessional",1.5],
      ["CSE 315","Computer Architecture and Design",3],
      ["CSE 317","Software Engineering and Design Patterns",3],
      ["CSE 318","Software Engineering and Design Patterns Sessional",1],
      ["CSE 319","Theory of Computation",3],
      ["CE 311","Engineering Drawing",1],
      ["CE 312","Engineering Drawing and CAD Sessional",1]
    ]
  },
  {
    sem: "Sixth Semester",
    level: "Level 3 · Term II",
    list: [
      ["CSE 321","Data Communications",3],
      ["CSE 322","Data Communications Sessional",1],
      ["CSE 323","Web Technologies",2],
      ["CSE 324","Web Technologies Sessional",1.5],
      ["CSE 325","Microprocessor, Assembly Language and Computer Interfacing",3],
      ["CSE 326","Microprocessor, Assembly Language and Computer Interfacing Sessional",1.5],
      ["CSE 327","Computer Networks",3],
      ["CSE 328","Computer Networks Sessional",1.5],
      ["CSE 301","Integrated Design Project",2],
      ["CSE 329","Management Information System",2]
    ]
  },
  {
    sem: "Seventh Semester",
    level: "Level 4 · Term I",
    list: [
      ["CSE 411","Machine Learning",2],
      ["CSE 412","Machine Learning Sessional",1],
      ["CSE 413","Compiler Design and Construction",3],
      ["CSE 414","Compiler Design and Construction Sessional",1],
      ["CSE 415","Research Methodology and Complex Engineering Activities",2],
      ["GED 411","Business Communications",3],
      ["CSE 401","Capstone Project (Part-1)",2]
    ]
  },
  {
    sem: "Eighth Semester",
    level: "Level 4 · Term II",
    list: [
      ["CSE 421","Artificial Intelligence",3],
      ["CSE 422","Artificial Intelligence Sessional",1],
      ["GED 421","Sociology for Engineers",2],
      ["GED 423","Engineering Ethics",2],
      ["CSE 402","Capstone Project (Part-2)",4]
    ]
  }
];



const salesAnalysis = {
  slug: "sales-analysis",
  title: "Sales Performance Analysis",
  category: "Data Analyst",

  shortDescription:
    "Analyzing sales data to identify business trends, evaluate performance, and generate actionable insights.",

  overview: {
    description:
      "This project focuses on analyzing sales data to understand business performance, identify sales trends, and discover opportunities for improvement.",

    objectives: [
      "Understand overall sales performance.",
      "Identify top-performing products and categories.",
      "Analyze revenue trends over time.",
      "Generate insights to support business decisions.",
    ],
  },

  businessProblem: [
    "The business needs to understand its overall sales performance.",
    "Management needs to identify products that contribute the most revenue.",
    "Sales trends need to be analyzed to support better business planning.",
  ],

  dataset: {
    description:
      "A sales transaction dataset containing information about orders, products, customers, dates, quantities, and revenue.",

    fields: [
      "Order ID",
      "Order Date",
      "Customer ID",
      "Product Name",
      "Category",
      "Quantity",
      "Sales",
      "Profit",
    ],

    source: "Dataset source will be added here.",
  },

  dataCleaning: [
    "Inspect missing values in the dataset.",
    "Identify and remove duplicate records.",
    "Check data types and correct inconsistent formats.",
    "Validate numerical values.",
    "Prepare the dataset for analysis.",
  ],

  eda: [
    "Analyze total revenue and profit.",
    "Identify top-selling products.",
    "Analyze monthly sales trends.",
    "Compare sales performance across categories.",
    "Explore customer purchasing patterns.",
  ],

  visualizations: [
    {
      src: "/projects/sales/sales-dashboard.png",
      alt: "Sales Performance Dashboard",
      caption: "Overall sales performance dashboard.",
    },
    {
      src: "/projects/sales/monthly-sales.png",
      alt: "Monthly Sales Analysis",
      caption: "Monthly sales trend visualization.",
    },
  ],

  insights: [
    "Sales performance patterns will be documented based on the analysis.",
    "Top-performing products will be identified.",
    "Revenue trends will be evaluated.",
  ],

  recommendations: [
    "Monitor sales performance regularly.",
    "Use product performance to support inventory planning.",
    "Use historical sales trends for business planning.",
  ],

  tools: ["Python", "Pandas", "SQL", "Power BI", "Microsoft Excel"],

  resources: {
    github: "",
    documentation: "",
    dashboard: "",
    demo: "",
    other: "",
  },
};

export default salesAnalysis;

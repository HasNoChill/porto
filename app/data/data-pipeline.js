const dataPipeline = {
  slug: "data-pipeline",
  title: "ETL Data Pipeline",
  category: "Data Engineer",

  shortDescription:
    "Building an ETL data pipeline to extract, transform, validate, and load data into a structured database.",

  overview: {
    description:
      "This project demonstrates the development of a data pipeline that processes raw data and transforms it into structured data ready for analytical purposes.",

    objectives: [
      "Build an end-to-end ETL workflow.",
      "Extract data from different sources.",
      "Transform raw data into a consistent format.",
      "Load processed data into a database.",
      "Ensure data quality and reliability.",
    ],
  },

  architecture: {
    description:
      "The pipeline architecture describes how data moves from its source through extraction, transformation, validation, and loading processes.",

    components: [
      "Data Source",
      "Data Extraction",
      "Data Transformation",
      "Data Validation",
      "Database / Data Warehouse",
    ],

    diagram: "",
  },

  dataSources: [
    "Source data will be documented here.",
    "Data format and structure will be described here.",
  ],

  extraction: [
    "Connect to the data source.",
    "Extract raw data.",
    "Handle extraction errors.",
    "Store extracted data for processing.",
  ],

  transformation: [
    "Clean missing and inconsistent values.",
    "Standardize column names and data formats.",
    "Transform data types.",
    "Apply business rules.",
    "Prepare data for database loading.",
  ],

  loading: [
    "Connect to the target database.",
    "Load transformed data into database tables.",
    "Verify inserted records.",
    "Ensure data consistency.",
  ],

  dataValidation: [
    "Check missing values.",
    "Identify duplicate records.",
    "Validate data types.",
    "Verify record counts.",
    "Check data integrity.",
  ],

  pipelineWorkflow: [
    "Extract raw data from the source.",
    "Transform and clean the extracted data.",
    "Validate processed data.",
    "Load data into the target database.",
    "Monitor pipeline execution.",
  ],

  visualizations: [
    {
      src: "/projects/pipeline/architecture.png",
      alt: "ETL Pipeline Architecture",
      caption: "Overview of the ETL pipeline architecture.",
    },
    {
      src: "/projects/pipeline/workflow.png",
      alt: "ETL Workflow",
      caption: "Data processing workflow.",
    },
  ],

  tools: ["Python", "SQL", "PostgreSQL", "Apache Airflow", "Pandas"],

  resources: {
    github: "",
    documentation: "",
    dashboard: "",
    demo: "",
    other: "",
  },
};

export default dataPipeline;

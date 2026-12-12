module.exports=[(()=>{"use strict";return["[project]/app/data/cat-classification.js [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
const catClassification = {
    slug: "cat-classification",
    title: "Cat Breed Classification Using EfficientNet-B4",
    category: "Machine Learning",
    shortDescription: "An image classification project using Convolutional Neural Network and EfficientNet-B4 to identify cat breeds.",
    overview: {
        description: "This project implements a Convolutional Neural Network using the EfficientNet-B4 architecture to classify cat breeds based on digital images.",
        objectives: [
            "Develop an image classification model.",
            "Implement transfer learning using EfficientNet-B4.",
            "Train the model using a cat breed image dataset.",
            "Evaluate model performance using classification metrics."
        ]
    },
    dataset: {
        name: "CatBreedsRefined-v2",
        source: "Kaggle - doctrinek/catbreedsrefined-7k",
        totalImages: 7393,
        numberOfClasses: 20,
        imageSize: "380 x 380 pixels",
        split: {
            training: "70%",
            validation: "15%",
            testing: "15%"
        }
    },
    preprocessing: [
        "Load and organize image datasets.",
        "Resize images to 380 x 380 pixels.",
        "Apply EfficientNet preprocessing.",
        "Separate data into training, validation, and testing sets."
    ],
    augmentation: [
        "Rotation",
        "Width shift",
        "Height shift",
        "Shear transformation",
        "Zoom",
        "Horizontal flipping"
    ],
    modelArchitecture: {
        name: "EfficientNet-B4",
        baseModel: "ImageNet pretrained weights",
        classificationHead: [
            "Global Average Pooling 2D",
            "Batch Normalization",
            "Dropout (0.4)",
            "Dense (512 neurons, ReLU)",
            "Dropout (0.3)",
            "Dense (20 classes, Softmax)"
        ],
        trainingStrategy: [
            "Transfer learning",
            "Fine-tuning",
            "Adam optimizer",
            "Categorical crossentropy loss"
        ]
    },
    training: [
        "Load pretrained EfficientNet-B4 weights.",
        "Train the classification head.",
        "Fine-tune selected layers of the model.",
        "Monitor training and validation accuracy.",
        "Save the final trained model."
    ],
    evaluation: {
        accuracy: "82.95% reported classification accuracy",
        precision: "83.08% weighted precision",
        recall: "82.95% weighted recall",
        f1Score: "82.72% weighted F1-score",
        confusionMatrix: "/projects/cat-classification/confusion-matrix.png",
        metrics: [
            "Accuracy",
            "Precision",
            "Recall",
            "F1-score",
            "Confusion Matrix"
        ]
    },
    visualizations: [
        {
            src: "/projects/cat-classification/accuracy.png",
            alt: "Training and Validation Accuracy",
            caption: "Training and validation accuracy."
        },
        {
            src: "/projects/cat-classification/loss.png",
            alt: "Training and Validation Loss",
            caption: "Training and validation loss."
        },
        {
            src: "/projects/cat-classification/confusion-matrix.png",
            alt: "Confusion Matrix",
            caption: "Model classification confusion matrix."
        }
    ],
    tools: [
        "Python",
        "TensorFlow",
        "Keras",
        "EfficientNet-B4",
        "NumPy",
        "Pandas",
        "Google Colab"
    ],
    resources: {
        github: "",
        documentation: "",
        dashboard: "",
        demo: "predikcing.streamlit.app",
        other: ""
    }
};
const __TURBOPACK__default__export__ = catClassification;
}),"[project]/app/data/data-pipeline.js [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
const dataPipeline = {
    slug: "data-pipeline",
    title: "ETL Data Pipeline",
    category: "Data Engineer",
    shortDescription: "Building an ETL data pipeline to extract, transform, validate, and load data into a structured database.",
    overview: {
        description: "This project demonstrates the development of a data pipeline that processes raw data and transforms it into structured data ready for analytical purposes.",
        objectives: [
            "Build an end-to-end ETL workflow.",
            "Extract data from different sources.",
            "Transform raw data into a consistent format.",
            "Load processed data into a database.",
            "Ensure data quality and reliability."
        ]
    },
    architecture: {
        description: "The pipeline architecture describes how data moves from its source through extraction, transformation, validation, and loading processes.",
        components: [
            "Data Source",
            "Data Extraction",
            "Data Transformation",
            "Data Validation",
            "Database / Data Warehouse"
        ],
        diagram: ""
    },
    dataSources: [
        "Source data will be documented here.",
        "Data format and structure will be described here."
    ],
    extraction: [
        "Connect to the data source.",
        "Extract raw data.",
        "Handle extraction errors.",
        "Store extracted data for processing."
    ],
    transformation: [
        "Clean missing and inconsistent values.",
        "Standardize column names and data formats.",
        "Transform data types.",
        "Apply business rules.",
        "Prepare data for database loading."
    ],
    loading: [
        "Connect to the target database.",
        "Load transformed data into database tables.",
        "Verify inserted records.",
        "Ensure data consistency."
    ],
    dataValidation: [
        "Check missing values.",
        "Identify duplicate records.",
        "Validate data types.",
        "Verify record counts.",
        "Check data integrity."
    ],
    pipelineWorkflow: [
        "Extract raw data from the source.",
        "Transform and clean the extracted data.",
        "Validate processed data.",
        "Load data into the target database.",
        "Monitor pipeline execution."
    ],
    visualizations: [
        {
            src: "/projects/pipeline/architecture.png",
            alt: "ETL Pipeline Architecture",
            caption: "Overview of the ETL pipeline architecture."
        },
        {
            src: "/projects/pipeline/workflow.png",
            alt: "ETL Workflow",
            caption: "Data processing workflow."
        }
    ],
    tools: [
        "Python",
        "SQL",
        "PostgreSQL",
        "Apache Airflow",
        "Pandas"
    ],
    resources: {
        github: "",
        documentation: "",
        dashboard: "",
        demo: "",
        other: ""
    }
};
const __TURBOPACK__default__export__ = dataPipeline;
}),"[project]/app/data/index.js [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "projects",
    ()=>projects
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$data$2f$sales$2d$analysis$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/data/sales-analysis.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$data$2f$data$2d$pipeline$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/data/data-pipeline.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$data$2f$cat$2d$classification$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/data/cat-classification.js [app-rsc] (ecmascript)");
;
;
;
const projects = [
    __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$data$2f$sales$2d$analysis$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"],
    __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$data$2f$data$2d$pipeline$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"],
    __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$data$2f$cat$2d$classification$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"]
];
}),"[project]/app/data/sales-analysis.js [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
const salesAnalysis = {
    slug: "sales-analysis",
    title: "Sales Performance Analysis",
    category: "Data Analyst",
    shortDescription: "Analyzing sales data to identify business trends, evaluate performance, and generate actionable insights.",
    overview: {
        description: "This project focuses on analyzing sales data to understand business performance, identify sales trends, and discover opportunities for improvement.",
        objectives: [
            "Understand overall sales performance.",
            "Identify top-performing products and categories.",
            "Analyze revenue trends over time.",
            "Generate insights to support business decisions."
        ]
    },
    businessProblem: [
        "The business needs to understand its overall sales performance.",
        "Management needs to identify products that contribute the most revenue.",
        "Sales trends need to be analyzed to support better business planning."
    ],
    dataset: {
        description: "A sales transaction dataset containing information about orders, products, customers, dates, quantities, and revenue.",
        fields: [
            "Order ID",
            "Order Date",
            "Customer ID",
            "Product Name",
            "Category",
            "Quantity",
            "Sales",
            "Profit"
        ],
        source: "Dataset source will be added here."
    },
    dataCleaning: [
        "Inspect missing values in the dataset.",
        "Identify and remove duplicate records.",
        "Check data types and correct inconsistent formats.",
        "Validate numerical values.",
        "Prepare the dataset for analysis."
    ],
    eda: [
        "Analyze total revenue and profit.",
        "Identify top-selling products.",
        "Analyze monthly sales trends.",
        "Compare sales performance across categories.",
        "Explore customer purchasing patterns."
    ],
    visualizations: [
        {
            src: "/projects/sales/sales-dashboard.png",
            alt: "Sales Performance Dashboard",
            caption: "Overall sales performance dashboard."
        },
        {
            src: "/projects/sales/monthly-sales.png",
            alt: "Monthly Sales Analysis",
            caption: "Monthly sales trend visualization."
        }
    ],
    insights: [
        "Sales performance patterns will be documented based on the analysis.",
        "Top-performing products will be identified.",
        "Revenue trends will be evaluated."
    ],
    recommendations: [
        "Monitor sales performance regularly.",
        "Use product performance to support inventory planning.",
        "Use historical sales trends for business planning."
    ],
    tools: [
        "Python",
        "Pandas",
        "SQL",
        "Power BI",
        "Microsoft Excel"
    ],
    resources: {
        github: "",
        documentation: "",
        dashboard: "",
        demo: "",
        other: ""
    }
};
const __TURBOPACK__default__export__ = salesAnalysis;
}),"[project]/app/projects/[slug]/page.js [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>ProjectDetail
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.react-server.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$api$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/next/dist/api/navigation.react-server.js [app-rsc] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/components/navigation.react-server.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$data$2f$index$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/data/index.js [app-rsc] (ecmascript)");
;
;
;
;
// Komponen untuk menampilkan daftar informasi
function ContentSection({ number, title, children }) {
    if (!children) return null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        className: "border-t border-white/10 py-10",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex items-start gap-5",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "text-sm font-semibold text-blue-400",
                    children: number
                }, void 0, false, {
                    fileName: "[project]/app/projects/[slug]/page.js",
                    lineNumber: 12,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex-1 min-w-0",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                            className: "text-2xl font-bold",
                            children: title
                        }, void 0, false, {
                            fileName: "[project]/app/projects/[slug]/page.js",
                            lineNumber: 15,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "mt-5 space-y-4 text-gray-400 leading-8",
                            children: children
                        }, void 0, false, {
                            fileName: "[project]/app/projects/[slug]/page.js",
                            lineNumber: 16,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/projects/[slug]/page.js",
                    lineNumber: 14,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/app/projects/[slug]/page.js",
            lineNumber: 11,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/app/projects/[slug]/page.js",
        lineNumber: 10,
        columnNumber: 5
    }, this);
}
// Komponen untuk menampilkan array sebagai bullet list
function ItemList({ items }) {
    if (!Array.isArray(items) || items.length === 0) return null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
        className: "space-y-3",
        children: items.map((item, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                className: "flex gap-3",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "text-blue-400",
                        children: "•"
                    }, void 0, false, {
                        fileName: "[project]/app/projects/[slug]/page.js",
                        lineNumber: 33,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: item
                    }, void 0, false, {
                        fileName: "[project]/app/projects/[slug]/page.js",
                        lineNumber: 34,
                        columnNumber: 11
                    }, this)
                ]
            }, index, true, {
                fileName: "[project]/app/projects/[slug]/page.js",
                lineNumber: 32,
                columnNumber: 9
            }, this))
    }, void 0, false, {
        fileName: "[project]/app/projects/[slug]/page.js",
        lineNumber: 30,
        columnNumber: 5
    }, this);
}
// Komponen untuk menampilkan overview
function Overview({ overview }) {
    if (!overview) return null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            overview.description && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                children: overview.description
            }, void 0, false, {
                fileName: "[project]/app/projects/[slug]/page.js",
                lineNumber: 47,
                columnNumber: 32
            }, this),
            overview.objectives && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                        className: "font-semibold text-white",
                        children: "Project Objectives"
                    }, void 0, false, {
                        fileName: "[project]/app/projects/[slug]/page.js",
                        lineNumber: 51,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(ItemList, {
                        items: overview.objectives
                    }, void 0, false, {
                        fileName: "[project]/app/projects/[slug]/page.js",
                        lineNumber: 52,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/projects/[slug]/page.js",
                lineNumber: 50,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/projects/[slug]/page.js",
        lineNumber: 46,
        columnNumber: 5
    }, this);
}
// Komponen untuk menampilkan dataset
function Dataset({ dataset }) {
    if (!dataset) return null;
    if (typeof dataset === "string") {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            children: dataset
        }, void 0, false, {
            fileName: "[project]/app/projects/[slug]/page.js",
            lineNumber: 64,
            columnNumber: 12
        }, this);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            dataset.description && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                children: dataset.description
            }, void 0, false, {
                fileName: "[project]/app/projects/[slug]/page.js",
                lineNumber: 69,
                columnNumber: 31
            }, this),
            dataset.name && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                        className: "text-white",
                        children: "Dataset:"
                    }, void 0, false, {
                        fileName: "[project]/app/projects/[slug]/page.js",
                        lineNumber: 72,
                        columnNumber: 11
                    }, this),
                    " ",
                    dataset.name
                ]
            }, void 0, true, {
                fileName: "[project]/app/projects/[slug]/page.js",
                lineNumber: 71,
                columnNumber: 9
            }, this),
            dataset.source && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                        className: "text-white",
                        children: "Source:"
                    }, void 0, false, {
                        fileName: "[project]/app/projects/[slug]/page.js",
                        lineNumber: 77,
                        columnNumber: 11
                    }, this),
                    " ",
                    dataset.source
                ]
            }, void 0, true, {
                fileName: "[project]/app/projects/[slug]/page.js",
                lineNumber: 76,
                columnNumber: 9
            }, this),
            dataset.totalImages && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                        className: "text-white",
                        children: "Total Images:"
                    }, void 0, false, {
                        fileName: "[project]/app/projects/[slug]/page.js",
                        lineNumber: 82,
                        columnNumber: 11
                    }, this),
                    " ",
                    dataset.totalImages.toLocaleString("en-US")
                ]
            }, void 0, true, {
                fileName: "[project]/app/projects/[slug]/page.js",
                lineNumber: 81,
                columnNumber: 9
            }, this),
            dataset.numberOfClasses && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                        className: "text-white",
                        children: "Number of Classes:"
                    }, void 0, false, {
                        fileName: "[project]/app/projects/[slug]/page.js",
                        lineNumber: 88,
                        columnNumber: 11
                    }, this),
                    " ",
                    dataset.numberOfClasses
                ]
            }, void 0, true, {
                fileName: "[project]/app/projects/[slug]/page.js",
                lineNumber: 87,
                columnNumber: 9
            }, this),
            dataset.imageSize && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                        className: "text-white",
                        children: "Image Size:"
                    }, void 0, false, {
                        fileName: "[project]/app/projects/[slug]/page.js",
                        lineNumber: 94,
                        columnNumber: 11
                    }, this),
                    " ",
                    dataset.imageSize
                ]
            }, void 0, true, {
                fileName: "[project]/app/projects/[slug]/page.js",
                lineNumber: 93,
                columnNumber: 9
            }, this),
            dataset.split && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                        className: "font-semibold text-white",
                        children: "Dataset Split"
                    }, void 0, false, {
                        fileName: "[project]/app/projects/[slug]/page.js",
                        lineNumber: 101,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(ItemList, {
                        items: [
                            `Training: ${dataset.split.training}`,
                            `Validation: ${dataset.split.validation}`,
                            `Testing: ${dataset.split.testing}`
                        ]
                    }, void 0, false, {
                        fileName: "[project]/app/projects/[slug]/page.js",
                        lineNumber: 102,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/projects/[slug]/page.js",
                lineNumber: 100,
                columnNumber: 9
            }, this),
            dataset.fields && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                        className: "font-semibold text-white",
                        children: "Dataset Fields"
                    }, void 0, false, {
                        fileName: "[project]/app/projects/[slug]/page.js",
                        lineNumber: 114,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(ItemList, {
                        items: dataset.fields
                    }, void 0, false, {
                        fileName: "[project]/app/projects/[slug]/page.js",
                        lineNumber: 115,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/projects/[slug]/page.js",
                lineNumber: 113,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/projects/[slug]/page.js",
        lineNumber: 68,
        columnNumber: 5
    }, this);
}
// Komponen untuk menampilkan visualisasi
function Visualizations({ visualizations }) {
    if (!Array.isArray(visualizations) || visualizations.length === 0) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            children: "Project visualizations will be added here."
        }, void 0, false, {
            fileName: "[project]/app/projects/[slug]/page.js",
            lineNumber: 125,
            columnNumber: 12
        }, this);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "grid gap-7",
        children: visualizations.map((image, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("figure", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                        src: image.src,
                        alt: image.alt,
                        className: "w-full rounded-xl border border-white/10"
                    }, void 0, false, {
                        fileName: "[project]/app/projects/[slug]/page.js",
                        lineNumber: 132,
                        columnNumber: 11
                    }, this),
                    image.caption && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("figcaption", {
                        className: "mt-3 text-sm text-gray-500",
                        children: image.caption
                    }, void 0, false, {
                        fileName: "[project]/app/projects/[slug]/page.js",
                        lineNumber: 138,
                        columnNumber: 13
                    }, this)
                ]
            }, index, true, {
                fileName: "[project]/app/projects/[slug]/page.js",
                lineNumber: 131,
                columnNumber: 9
            }, this))
    }, void 0, false, {
        fileName: "[project]/app/projects/[slug]/page.js",
        lineNumber: 129,
        columnNumber: 5
    }, this);
}
// Komponen untuk menampilkan resources
function Resources({ resources }) {
    if (!resources) return null;
    const links = [
        {
            label: "GitHub Repository",
            url: resources.github
        },
        {
            label: "Documentation",
            url: resources.documentation
        },
        {
            label: "Dashboard",
            url: resources.dashboard
        },
        {
            label: "Live Demo",
            url: resources.demo
        },
        {
            label: "Other Resource",
            url: resources.other
        }
    ].filter((item)=>item.url);
    if (links.length === 0) return null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex flex-wrap gap-3",
        children: links.map((item)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                href: item.url,
                target: "_blank",
                rel: "noopener noreferrer",
                className: "rounded-lg border border-blue-500/30 bg-blue-500/10 px-4 py-3 text-sm text-blue-300 transition hover:bg-blue-500/20",
                children: [
                    item.label,
                    " ↗"
                ]
            }, item.label, true, {
                fileName: "[project]/app/projects/[slug]/page.js",
                lineNumber: 165,
                columnNumber: 9
            }, this))
    }, void 0, false, {
        fileName: "[project]/app/projects/[slug]/page.js",
        lineNumber: 163,
        columnNumber: 5
    }, this);
}
async function ProjectDetail({ params }) {
    const { slug } = await params;
    const project = __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$data$2f$index$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["projects"].find((item)=>item.slug === slug);
    if (!project) (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["notFound"])();
    const isDataAnalyst = project.category === "Data Analyst";
    const isDataEngineer = project.category === "Data Engineer";
    const isMachineLearning = project.category === "Machine Learning";
    let sections = [];
    if (isDataAnalyst) {
        sections = [
            {
                title: "Business Problem",
                content: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(ItemList, {
                    items: project.businessProblem
                }, void 0, false, {
                    fileName: "[project]/app/projects/[slug]/page.js",
                    lineNumber: 197,
                    columnNumber: 18
                }, this)
            },
            {
                title: "Dataset",
                content: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Dataset, {
                    dataset: project.dataset
                }, void 0, false, {
                    fileName: "[project]/app/projects/[slug]/page.js",
                    lineNumber: 201,
                    columnNumber: 18
                }, this)
            },
            {
                title: "Data Cleaning & Preparation",
                content: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(ItemList, {
                    items: project.dataCleaning
                }, void 0, false, {
                    fileName: "[project]/app/projects/[slug]/page.js",
                    lineNumber: 205,
                    columnNumber: 18
                }, this)
            },
            {
                title: "Exploratory Data Analysis",
                content: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(ItemList, {
                    items: project.eda
                }, void 0, false, {
                    fileName: "[project]/app/projects/[slug]/page.js",
                    lineNumber: 209,
                    columnNumber: 18
                }, this)
            },
            {
                title: "Key Insights",
                content: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(ItemList, {
                    items: project.insights
                }, void 0, false, {
                    fileName: "[project]/app/projects/[slug]/page.js",
                    lineNumber: 213,
                    columnNumber: 18
                }, this)
            },
            {
                title: "Recommendations",
                content: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(ItemList, {
                    items: project.recommendations
                }, void 0, false, {
                    fileName: "[project]/app/projects/[slug]/page.js",
                    lineNumber: 217,
                    columnNumber: 18
                }, this)
            }
        ];
    }
    if (isDataEngineer) {
        sections = [
            {
                title: "Pipeline Architecture",
                content: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            children: project.architecture?.description
                        }, void 0, false, {
                            fileName: "[project]/app/projects/[slug]/page.js",
                            lineNumber: 228,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(ItemList, {
                            items: project.architecture?.components
                        }, void 0, false, {
                            fileName: "[project]/app/projects/[slug]/page.js",
                            lineNumber: 229,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/projects/[slug]/page.js",
                    lineNumber: 227,
                    columnNumber: 11
                }, this)
            },
            {
                title: "Data Sources",
                content: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(ItemList, {
                    items: project.dataSources
                }, void 0, false, {
                    fileName: "[project]/app/projects/[slug]/page.js",
                    lineNumber: 235,
                    columnNumber: 18
                }, this)
            },
            {
                title: "Data Extraction",
                content: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(ItemList, {
                    items: project.extraction
                }, void 0, false, {
                    fileName: "[project]/app/projects/[slug]/page.js",
                    lineNumber: 239,
                    columnNumber: 18
                }, this)
            },
            {
                title: "Data Transformation",
                content: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(ItemList, {
                    items: project.transformation
                }, void 0, false, {
                    fileName: "[project]/app/projects/[slug]/page.js",
                    lineNumber: 243,
                    columnNumber: 18
                }, this)
            },
            {
                title: "Data Loading",
                content: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(ItemList, {
                    items: project.loading
                }, void 0, false, {
                    fileName: "[project]/app/projects/[slug]/page.js",
                    lineNumber: 247,
                    columnNumber: 18
                }, this)
            },
            {
                title: "Data Validation",
                content: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(ItemList, {
                    items: project.dataValidation
                }, void 0, false, {
                    fileName: "[project]/app/projects/[slug]/page.js",
                    lineNumber: 251,
                    columnNumber: 18
                }, this)
            },
            {
                title: "Pipeline Workflow",
                content: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(ItemList, {
                    items: project.pipelineWorkflow
                }, void 0, false, {
                    fileName: "[project]/app/projects/[slug]/page.js",
                    lineNumber: 255,
                    columnNumber: 18
                }, this)
            }
        ];
    }
    if (isMachineLearning) {
        sections = [
            {
                title: "Dataset",
                content: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Dataset, {
                    dataset: project.dataset
                }, void 0, false, {
                    fileName: "[project]/app/projects/[slug]/page.js",
                    lineNumber: 264,
                    columnNumber: 18
                }, this)
            },
            {
                title: "Data Preprocessing",
                content: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(ItemList, {
                    items: project.preprocessing
                }, void 0, false, {
                    fileName: "[project]/app/projects/[slug]/page.js",
                    lineNumber: 268,
                    columnNumber: 18
                }, this)
            },
            {
                title: "Data Augmentation",
                content: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(ItemList, {
                    items: project.augmentation
                }, void 0, false, {
                    fileName: "[project]/app/projects/[slug]/page.js",
                    lineNumber: 272,
                    columnNumber: 18
                }, this)
            },
            {
                title: "Model Architecture",
                content: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                    className: "text-white",
                                    children: "Architecture:"
                                }, void 0, false, {
                                    fileName: "[project]/app/projects/[slug]/page.js",
                                    lineNumber: 279,
                                    columnNumber: 15
                                }, this),
                                " ",
                                project.modelArchitecture?.name
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/projects/[slug]/page.js",
                            lineNumber: 278,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                    className: "text-white",
                                    children: "Base Model:"
                                }, void 0, false, {
                                    fileName: "[project]/app/projects/[slug]/page.js",
                                    lineNumber: 283,
                                    columnNumber: 15
                                }, this),
                                " ",
                                project.modelArchitecture?.baseModel
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/projects/[slug]/page.js",
                            lineNumber: 282,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                            className: "font-semibold text-white",
                            children: "Classification Head"
                        }, void 0, false, {
                            fileName: "[project]/app/projects/[slug]/page.js",
                            lineNumber: 286,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(ItemList, {
                            items: project.modelArchitecture?.classificationHead
                        }, void 0, false, {
                            fileName: "[project]/app/projects/[slug]/page.js",
                            lineNumber: 287,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                            className: "font-semibold text-white",
                            children: "Training Strategy"
                        }, void 0, false, {
                            fileName: "[project]/app/projects/[slug]/page.js",
                            lineNumber: 288,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(ItemList, {
                            items: project.modelArchitecture?.trainingStrategy
                        }, void 0, false, {
                            fileName: "[project]/app/projects/[slug]/page.js",
                            lineNumber: 289,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/projects/[slug]/page.js",
                    lineNumber: 277,
                    columnNumber: 11
                }, this)
            },
            {
                title: "Model Training",
                content: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(ItemList, {
                    items: project.training
                }, void 0, false, {
                    fileName: "[project]/app/projects/[slug]/page.js",
                    lineNumber: 295,
                    columnNumber: 18
                }, this)
            },
            {
                title: "Model Evaluation",
                content: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
                    children: project.evaluation && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "grid gap-3 sm:grid-cols-2",
                                children: [
                                    [
                                        "Accuracy",
                                        project.evaluation.accuracy
                                    ],
                                    [
                                        "Precision",
                                        project.evaluation.precision
                                    ],
                                    [
                                        "Recall",
                                        project.evaluation.recall
                                    ],
                                    [
                                        "F1-Score",
                                        project.evaluation.f1Score
                                    ]
                                ].filter((item)=>item[1]).map(([label, value])=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "rounded-xl border border-white/10 bg-white/[0.03] p-4",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-sm text-gray-500",
                                                children: label
                                            }, void 0, false, {
                                                fileName: "[project]/app/projects/[slug]/page.js",
                                                lineNumber: 316,
                                                columnNumber: 25
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "mt-2 font-semibold text-blue-300",
                                                children: value
                                            }, void 0, false, {
                                                fileName: "[project]/app/projects/[slug]/page.js",
                                                lineNumber: 317,
                                                columnNumber: 25
                                            }, this)
                                        ]
                                    }, label, true, {
                                        fileName: "[project]/app/projects/[slug]/page.js",
                                        lineNumber: 312,
                                        columnNumber: 23
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/app/projects/[slug]/page.js",
                                lineNumber: 303,
                                columnNumber: 17
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(ItemList, {
                                items: project.evaluation.metrics
                            }, void 0, false, {
                                fileName: "[project]/app/projects/[slug]/page.js",
                                lineNumber: 323,
                                columnNumber: 17
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/projects/[slug]/page.js",
                        lineNumber: 302,
                        columnNumber: 15
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/app/projects/[slug]/page.js",
                    lineNumber: 300,
                    columnNumber: 11
                }, this)
            }
        ];
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
        className: "relative min-h-screen overflow-hidden bg-[#080b14] text-white",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "pointer-events-none absolute inset-0",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "absolute -left-40 top-0 h-96 w-96 rounded-full bg-blue-600/15 blur-[120px]"
                    }, void 0, false, {
                        fileName: "[project]/app/projects/[slug]/page.js",
                        lineNumber: 336,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "absolute right-0 top-96 h-96 w-96 rounded-full bg-indigo-600/10 blur-[120px]"
                    }, void 0, false, {
                        fileName: "[project]/app/projects/[slug]/page.js",
                        lineNumber: 337,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/projects/[slug]/page.js",
                lineNumber: 335,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "relative mx-auto max-w-5xl px-6 py-16",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                        href: "/#projects",
                        className: "text-sm text-blue-400 transition hover:text-blue-300",
                        children: "← Back to Projects"
                    }, void 0, false, {
                        fileName: "[project]/app/projects/[slug]/page.js",
                        lineNumber: 341,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
                        className: "py-20",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "mb-5 text-sm font-semibold uppercase tracking-[0.25em] text-blue-400",
                                children: project.category
                            }, void 0, false, {
                                fileName: "[project]/app/projects/[slug]/page.js",
                                lineNumber: 350,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                className: "max-w-4xl text-4xl font-bold leading-tight md:text-6xl",
                                children: project.title
                            }, void 0, false, {
                                fileName: "[project]/app/projects/[slug]/page.js",
                                lineNumber: 354,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "mt-7 max-w-3xl text-lg leading-8 text-gray-400",
                                children: project.shortDescription
                            }, void 0, false, {
                                fileName: "[project]/app/projects/[slug]/page.js",
                                lineNumber: 358,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "mt-8 flex flex-wrap gap-3",
                                children: (project.tools || []).map((tool)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "rounded-lg border border-blue-500/20 bg-blue-500/10 px-4 py-2 text-sm text-blue-300",
                                        children: tool
                                    }, tool, false, {
                                        fileName: "[project]/app/projects/[slug]/page.js",
                                        lineNumber: 364,
                                        columnNumber: 15
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/app/projects/[slug]/page.js",
                                lineNumber: 362,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/projects/[slug]/page.js",
                        lineNumber: 349,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(ContentSection, {
                        number: "01",
                        title: "Project Overview",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Overview, {
                            overview: project.overview
                        }, void 0, false, {
                            fileName: "[project]/app/projects/[slug]/page.js",
                            lineNumber: 376,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/app/projects/[slug]/page.js",
                        lineNumber: 375,
                        columnNumber: 9
                    }, this),
                    sections.map((section, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(ContentSection, {
                            number: String(index + 2).padStart(2, "0"),
                            title: section.title,
                            children: section.content
                        }, section.title, false, {
                            fileName: "[project]/app/projects/[slug]/page.js",
                            lineNumber: 381,
                            columnNumber: 11
                        }, this)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(ContentSection, {
                        number: String(sections.length + 2).padStart(2, "0"),
                        title: "Project Visualizations",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Visualizations, {
                            visualizations: project.visualizations
                        }, void 0, false, {
                            fileName: "[project]/app/projects/[slug]/page.js",
                            lineNumber: 395,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/app/projects/[slug]/page.js",
                        lineNumber: 391,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(ContentSection, {
                        number: String(sections.length + 3).padStart(2, "0"),
                        title: "Tools & Technologies",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex flex-wrap gap-3",
                            children: (project.tools || []).map((tool)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "rounded-lg border border-blue-500/20 bg-blue-500/10 px-4 py-2 text-sm text-blue-300",
                                    children: tool
                                }, tool, false, {
                                    fileName: "[project]/app/projects/[slug]/page.js",
                                    lineNumber: 405,
                                    columnNumber: 15
                                }, this))
                        }, void 0, false, {
                            fileName: "[project]/app/projects/[slug]/page.js",
                            lineNumber: 403,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/app/projects/[slug]/page.js",
                        lineNumber: 399,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(ContentSection, {
                        number: String(sections.length + 4).padStart(2, "0"),
                        title: "Project Resources",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Resources, {
                            resources: project.resources
                        }, void 0, false, {
                            fileName: "[project]/app/projects/[slug]/page.js",
                            lineNumber: 420,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/app/projects/[slug]/page.js",
                        lineNumber: 416,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "border-t border-white/10 py-12",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                            href: "/#projects",
                            className: "inline-flex rounded-lg bg-blue-600 px-6 py-3 font-medium transition hover:bg-blue-500",
                            children: "← Back to All Projects"
                        }, void 0, false, {
                            fileName: "[project]/app/projects/[slug]/page.js",
                            lineNumber: 425,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/app/projects/[slug]/page.js",
                        lineNumber: 424,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/projects/[slug]/page.js",
                lineNumber: 340,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/projects/[slug]/page.js",
        lineNumber: 333,
        columnNumber: 5
    }, this);
}
})]})(),"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),"[project]/app/projects/[slug]/page.js [app-rsc] (ecmascript, Next.js Server Component)",(function(__turbopack_context__){

__turbopack_context__.n(__turbopack_context__.i("[project]/app/projects/[slug]/page.js [app-rsc] (ecmascript)"));
})];

//# sourceMappingURL=%5Broot-of-the-server%5D__204ozi6mgk2ot._.js.map
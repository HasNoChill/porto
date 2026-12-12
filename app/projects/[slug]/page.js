import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "../../data";

// Komponen untuk menampilkan daftar informasi
function ContentSection({ number, title, children }) {
  if (!children) return null;

  return (
    <section className="border-t border-white/10 py-10">
      <div className="flex items-start gap-5">
        <span className="text-sm font-semibold text-blue-400">{number}</span>

        <div className="flex-1 min-w-0">
          <h2 className="text-2xl font-bold">{title}</h2>
          <div className="mt-5 space-y-4 text-gray-400 leading-8">
            {children}
          </div>
        </div>
      </div>
    </section>
  );
}

// Komponen untuk menampilkan array sebagai bullet list
function ItemList({ items }) {
  if (!Array.isArray(items) || items.length === 0) return null;

  return (
    <ul className="space-y-3">
      {items.map((item, index) => (
        <li key={index} className="flex gap-3">
          <span className="text-blue-400">•</span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

// Komponen untuk menampilkan overview
function Overview({ overview }) {
  if (!overview) return null;

  return (
    <>
      {overview.description && <p>{overview.description}</p>}

      {overview.objectives && (
        <>
          <h3 className="font-semibold text-white">Project Objectives</h3>
          <ItemList items={overview.objectives} />
        </>
      )}
    </>
  );
}

// Komponen untuk menampilkan dataset
function Dataset({ dataset }) {
  if (!dataset) return null;

  if (typeof dataset === "string") {
    return <p>{dataset}</p>;
  }

  return (
    <>
      {dataset.description && <p>{dataset.description}</p>}
      {dataset.name && (
        <p>
          <strong className="text-white">Dataset:</strong> {dataset.name}
        </p>
      )}
      {dataset.source && (
        <p>
          <strong className="text-white">Source:</strong> {dataset.source}
        </p>
      )}
      {dataset.totalImages && (
        <p>
          <strong className="text-white">Total Images:</strong>{" "}
          {dataset.totalImages.toLocaleString("en-US")}
        </p>
      )}
      {dataset.numberOfClasses && (
        <p>
          <strong className="text-white">Number of Classes:</strong>{" "}
          {dataset.numberOfClasses}
        </p>
      )}
      {dataset.imageSize && (
        <p>
          <strong className="text-white">Image Size:</strong>{" "}
          {dataset.imageSize}
        </p>
      )}

      {dataset.split && (
        <>
          <h3 className="font-semibold text-white">Dataset Split</h3>
          <ItemList
            items={[
              `Training: ${dataset.split.training}`,
              `Validation: ${dataset.split.validation}`,
              `Testing: ${dataset.split.testing}`,
            ]}
          />
        </>
      )}

      {dataset.fields && (
        <>
          <h3 className="font-semibold text-white">Dataset Fields</h3>
          <ItemList items={dataset.fields} />
        </>
      )}
    </>
  );
}

// Komponen untuk menampilkan visualisasi
function Visualizations({ visualizations }) {
  if (!Array.isArray(visualizations) || visualizations.length === 0) {
    return <p>Project visualizations will be added here.</p>;
  }

  return (
    <div className="grid gap-7">
      {visualizations.map((image, index) => (
        <figure key={index}>
          <img
            src={image.src}
            alt={image.alt}
            className="w-full rounded-xl border border-white/10"
          />
          {image.caption && (
            <figcaption className="mt-3 text-sm text-gray-500">
              {image.caption}
            </figcaption>
          )}
        </figure>
      ))}
    </div>
  );
}

// Komponen untuk menampilkan resources
function Resources({ resources }) {
  if (!resources) return null;

  const links = [
    { label: "GitHub Repository", url: resources.github },
    { label: "Documentation", url: resources.documentation },
    { label: "Dashboard", url: resources.dashboard },
    { label: "Live Demo", url: resources.demo },
    { label: "Other Resource", url: resources.other },
  ].filter((item) => item.url);

  if (links.length === 0) return null;

  return (
    <div className="flex flex-wrap gap-3">
      {links.map((item) => (
        <a
          key={item.label}
          href={item.url}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-lg border border-blue-500/30 bg-blue-500/10 px-4 py-3 text-sm text-blue-300 transition hover:bg-blue-500/20"
        >
          {item.label} ↗
        </a>
      ))}
    </div>
  );
}

// Halaman detail proyek
export default async function ProjectDetail({ params }) {
  const { slug } = await params;

  const project = projects.find((item) => item.slug === slug);

  if (!project) notFound();

  const isDataAnalyst = project.category === "Data Analyst";
  const isDataEngineer = project.category === "Data Engineer";
  const isMachineLearning = project.category === "Machine Learning";

  let sections = [];

  if (isDataAnalyst) {
    sections = [
      {
        title: "Business Problem",
        content: <ItemList items={project.businessProblem} />,
      },
      {
        title: "Dataset",
        content: <Dataset dataset={project.dataset} />,
      },
      {
        title: "Data Cleaning & Preparation",
        content: <ItemList items={project.dataCleaning} />,
      },
      {
        title: "Exploratory Data Analysis",
        content: <ItemList items={project.eda} />,
      },
      {
        title: "Key Insights",
        content: <ItemList items={project.insights} />,
      },
      {
        title: "Recommendations",
        content: <ItemList items={project.recommendations} />,
      },
    ];
  }

  if (isDataEngineer) {
    sections = [
      {
        title: "Pipeline Architecture",
        content: (
          <>
            <p>{project.architecture?.description}</p>
            <ItemList items={project.architecture?.components} />
          </>
        ),
      },
      {
        title: "Data Sources",
        content: <ItemList items={project.dataSources} />,
      },
      {
        title: "Data Extraction",
        content: <ItemList items={project.extraction} />,
      },
      {
        title: "Data Transformation",
        content: <ItemList items={project.transformation} />,
      },
      {
        title: "Data Loading",
        content: <ItemList items={project.loading} />,
      },
      {
        title: "Data Validation",
        content: <ItemList items={project.dataValidation} />,
      },
      {
        title: "Pipeline Workflow",
        content: <ItemList items={project.pipelineWorkflow} />,
      },
    ];
  }

  if (isMachineLearning) {
    sections = [
      {
        title: "Dataset",
        content: <Dataset dataset={project.dataset} />,
      },
      {
        title: "Data Preprocessing",
        content: <ItemList items={project.preprocessing} />,
      },
      {
        title: "Data Augmentation",
        content: <ItemList items={project.augmentation} />,
      },
      {
        title: "Model Architecture",
        content: (
          <>
            <p>
              <strong className="text-white">Architecture:</strong>{" "}
              {project.modelArchitecture?.name}
            </p>
            <p>
              <strong className="text-white">Base Model:</strong>{" "}
              {project.modelArchitecture?.baseModel}
            </p>
            <h3 className="font-semibold text-white">Classification Head</h3>
            <ItemList items={project.modelArchitecture?.classificationHead} />
            <h3 className="font-semibold text-white">Training Strategy</h3>
            <ItemList items={project.modelArchitecture?.trainingStrategy} />
          </>
        ),
      },
      {
        title: "Model Training",
        content: <ItemList items={project.training} />,
      },
      {
        title: "Model Evaluation",
        content: (
          <>
            {project.evaluation && (
              <>
                <div className="grid gap-3 sm:grid-cols-2">
                  {[
                    ["Accuracy", project.evaluation.accuracy],
                    ["Precision", project.evaluation.precision],
                    ["Recall", project.evaluation.recall],
                    ["F1-Score", project.evaluation.f1Score],
                  ]
                    .filter((item) => item[1])
                    .map(([label, value]) => (
                      <div
                        key={label}
                        className="rounded-xl border border-white/10 bg-white/[0.03] p-4"
                      >
                        <p className="text-sm text-gray-500">{label}</p>
                        <p className="mt-2 font-semibold text-blue-300">
                          {value}
                        </p>
                      </div>
                    ))}
                </div>
                <ItemList items={project.evaluation.metrics} />
              </>
            )}
          </>
        ),
      },
    ];
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#080b14] text-white">
      {/* BACKGROUND GRADIENT */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-40 top-0 h-96 w-96 rounded-full bg-blue-600/15 blur-[120px]" />
        <div className="absolute right-0 top-96 h-96 w-96 rounded-full bg-indigo-600/10 blur-[120px]" />
      </div>

      <div className="relative mx-auto max-w-5xl px-6 py-16">
        <Link
          href="/#projects"
          className="text-sm text-blue-400 transition hover:text-blue-300"
        >
          ← Back to Projects
        </Link>

        {/* PROJECT HEADER */}
        <header className="py-20">
          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.25em] text-blue-400">
            {project.category}
          </p>

          <h1 className="max-w-4xl text-4xl font-bold leading-tight md:text-6xl">
            {project.title}
          </h1>

          <p className="mt-7 max-w-3xl text-lg leading-8 text-gray-400">
            {project.shortDescription}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            {(project.tools || []).map((tool) => (
              <span
                key={tool}
                className="rounded-lg border border-blue-500/20 bg-blue-500/10 px-4 py-2 text-sm text-blue-300"
              >
                {tool}
              </span>
            ))}
          </div>
        </header>

        {/* PROJECT OVERVIEW */}
        <ContentSection number="01" title="Project Overview">
          <Overview overview={project.overview} />
        </ContentSection>

        {/* CATEGORY SPECIFIC CONTENT */}
        {sections.map((section, index) => (
          <ContentSection
            key={section.title}
            number={String(index + 2).padStart(2, "0")}
            title={section.title}
          >
            {section.content}
          </ContentSection>
        ))}

        {/* VISUALIZATIONS */}
        <ContentSection
          number={String(sections.length + 2).padStart(2, "0")}
          title="Project Visualizations"
        >
          <Visualizations visualizations={project.visualizations} />
        </ContentSection>

        {/* TOOLS */}
        <ContentSection
          number={String(sections.length + 3).padStart(2, "0")}
          title="Tools & Technologies"
        >
          <div className="flex flex-wrap gap-3">
            {(project.tools || []).map((tool) => (
              <span
                key={tool}
                className="rounded-lg border border-blue-500/20 bg-blue-500/10 px-4 py-2 text-sm text-blue-300"
              >
                {tool}
              </span>
            ))}
          </div>
        </ContentSection>

        {/* RESOURCES */}
        <ContentSection
          number={String(sections.length + 4).padStart(2, "0")}
          title="Project Resources"
        >
          <Resources resources={project.resources} />
        </ContentSection>

        {/* BACK TO PROJECTS */}
        <div className="border-t border-white/10 py-12">
          <Link
            href="/#projects"
            className="inline-flex rounded-lg bg-blue-600 px-6 py-3 font-medium transition hover:bg-blue-500"
          >
            ← Back to All Projects
          </Link>
        </div>
      </div>
    </main>
  );
}

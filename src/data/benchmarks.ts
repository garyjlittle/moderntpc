export type BenchmarkCategory = "enterprise" | "express" | "common" | "obsolete";

export interface Benchmark {
  slug: string;
  name: string;
  fullName: string;
  category: BenchmarkCategory;
  type: string;
  metric: string;
  version: string;
  status: "active" | "obsolete";
  summary: string;
  description: string;
  characteristics?: string[];
  moreInfoLinks?: { label: string; url: string }[];
  resultsLinks?: { label: string; url: string }[];
  localResultsUrl?: string;
  specUrl: string;
}

export const benchmarks: Benchmark[] = [
  {
    slug: "tpc-c",
    name: "TPC-C",
    fullName: "TPC Benchmark C",
    category: "enterprise",
    type: "OLTP",
    metric: "tpmC",
    version: "5.11.0",
    status: "active",
    summary:
      "On-Line Transaction Processing (OLTP) benchmark simulating a complete order-entry computing environment.",
    description:
      "Approved in July of 1992, TPC Benchmark C is an on-line transaction processing (OLTP) benchmark. TPC-C is more complex than previous OLTP benchmarks such as TPC-A because of its multiple transaction types, more complex database and overall execution structure. TPC-C involves a mix of five concurrent transactions of different types and complexity either executed on-line or queued for deferred execution. The database is comprised of nine types of tables with a wide range of record and population sizes. TPC-C is measured in transactions per minute (tpmC). While the benchmark portrays the activity of a wholesale supplier, TPC-C is not limited to the activity of any particular business segment, but, rather represents any industry that must manage, sell, or distribute a product or service.",
    characteristics: [
      "Contention on data access and update",
      "Databases consisting of many tables with a wide variety of sizes, attributes, and relationships",
      "Non-uniform distribution of data access through primary and secondary keys",
      "Transaction integrity (ACID properties)",
      "Significant disk input/output",
      "Moderate system and application execution time",
      "Multiple on-line terminal sessions",
      "On-line and deferred transaction execution modes",
      "Simultaneous execution of multiple transaction types spanning a breadth of complexity",
    ],
    moreInfoLinks: [
      {
        label: "Transaction Performance vs. Moore's Law",
        url: "https://link.springer.com/chapter/10.1007%2F978-3-642-18206-8_9",
      },
      {
        label: "Thousands of DebitCredit Transactions-Per-Second",
        url: "https://arxiv.org/abs/cs/0701161",
      },
      {
        label: "Order-Of-Magnitude Advantage Through Massive Parallelism",
        url: "http://dl.acm.org/citation.cfm?id=223784.223878",
      },
      {
        label: "Frequently Asked TPC-C Questions",
        url: "https://www.tpc.org/tpcc/faq5.asp",
      },
      {
        label: "Detailed TPC-C Description",
        url: "https://www.tpc.org/tpcc/detail5.asp",
      },
    ],
    resultsLinks: [
      {
        label: "Results Spreadsheet",
        url: "https://www.tpc.org/information/results_spreadsheet5.asp",
      },
      {
        label: "Advanced Sorting and Filtering",
        url: "https://www.tpc.org/tpcc/results/tpcc_advanced_sort5.asp",
      },
    ],
    specUrl:
      "https://www.tpc.org/tpc_documents_current_versions/current_specifications5.asp",
  },
  {
    slug: "tpc-di",
    name: "TPC-DI",
    fullName: "TPC Benchmark DI",
    category: "enterprise",
    type: "Data Integration",
    metric: "N/A",
    version: "1.1.0",
    status: "active",
    summary:
      "The first industry benchmark for Data Integration (ETL) workloads.",
    description:
      "Historically, the process of synchronizing a decision support system with data from operational systems has been referred to as Extract, Transform, Load (ETL) and the tools supporting such process have been referred to as ETL tools. Recently, ETL was replaced by the more comprehensive acronym, data integration (DI). DI describes the process of extracting and combining data from a variety of data source formats, transforming that data into a unified data model representation and loading it into a data store. The TPC-DI benchmark combines and transforms data extracted from an On-Line Transaction Processing (OLTP) system along with other sources of data, and loads it into a data warehouse. The source and destination data models, data transformations and implementation rules have been designed to be broadly representative of modern data integration requirements.",
    moreInfoLinks: [
      {
        label: "TPC-DI: The First Industry Benchmark for Data Integration",
        url: "http://dl.acm.org/citation.cfm?id=2733009",
      },
    ],
    resultsLinks: [],
    specUrl:
      "https://www.tpc.org/tpc_documents_current_versions/current_specifications5.asp",
  },
  {
    slug: "tpc-ds",
    name: "TPC-DS",
    fullName: "TPC Benchmark DS",
    category: "enterprise",
    type: "Decision Support",
    metric: "QphDS@Size",
    version: "4.0.0",
    status: "active",
    summary:
      "De-facto industry standard for measuring decision support system performance, including Big Data.",
    description:
      "TPC-DS is a decision support benchmark that models several generally applicable aspects of a decision support system, including queries and data maintenance. The benchmark provides a representative evaluation of performance as a general purpose decision support system. A benchmark result measures query response time in single user mode, query throughput in multi user mode and data maintenance performance for a given hardware, operating system, and data processing system configuration under a controlled, complex, multi-user decision support workload. The purpose of TPC benchmarks is to provide relevant, objective performance data to industry users. TPC-DS enables emerging technologies, such as Big Data systems, to execute the benchmark. The TPC-DS Price/Performance metric is expressed as Price/QphDS@Size for Version 2 and Price/kQphDS@Size for Version 3.",
    characteristics: [
      'Runs on "Big Data" solutions, such as RDBMS as well as Hadoop/Spark based systems',
      "Periodically synchronized with source OLTP databases through database maintenance functions",
      "Characterized by high CPU and IO load",
      "Executes queries of various operational requirements and complexities (e.g., ad-hoc, reporting, iterative OLAP, data mining)",
      "Gives answers to real-world business questions",
      "Examines large volumes of data",
    ],
    moreInfoLinks: [
      {
        label: "Why You Should Run TPC-DS: A Workload Analysis",
        url: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=0qiKwu4AAAAJ&citation_for_view=0qiKwu4AAAAJ:d1gkVwhDpl0C",
      },
      {
        label: "The Making of TPC-DS",
        url: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=0qiKwu4AAAAJ&citation_for_view=0qiKwu4AAAAJ:u-x6o8ySG0sC",
      },
    ],
    resultsLinks: [
      {
        label: "Advanced Sorting and Filtering",
        url: "http://www.tpc.org/tpcds/results/tpcds_advanced_sort5.asp",
      },
    ],
    specUrl:
      "https://www.tpc.org/tpc_documents_current_versions/current_specifications5.asp",
  },
  {
    slug: "tpc-e",
    name: "TPC-E",
    fullName: "TPC Benchmark E",
    category: "enterprise",
    type: "OLTP",
    metric: "tpsE",
    version: "1.14.0",
    status: "active",
    summary:
      "Modern OLTP benchmark modeling a stock brokerage firm with complex transaction types.",
    description:
      'Approved in February of 2007, TPC Benchmark E is an on-line transaction processing (OLTP) benchmark. TPC-E is more complex than previous OLTP benchmarks such as TPC-C because of its diverse transaction types, more complex database and overall execution structure. TPC-E involves a mix of twelve concurrent transactions of different types and complexity, either executed on-line or triggered by price or time criteria. The database is comprised of thirty-three tables with a wide range of columns, cardinality, and scaling properties. TPC-E is measured in transactions per second (tpsE). While the benchmark portrays the activity of a stock brokerage firm, TPC-E is not limited to the activity of any particular business segment, but rather represents any industry that must report upon and execute transactions of a financial nature. The benchmark is "scalable," meaning that the number of customers defined for the brokerage firm can be varied to represent the workloads of different-size businesses.',
    moreInfoLinks: [
      {
        label: "TPC-E vs. TPC-C: I/O Comparison Study",
        url: "http://www.cs.cmu.edu/~chensm/papers/TPCE-sigmod-record10.pdf",
      },
    ],
    resultsLinks: [
      {
        label: "Results Spreadsheet",
        url: "https://www.tpc.org/information/results_spreadsheet5.asp",
      },
      {
        label: "Advanced Sorting and Filtering",
        url: "https://www.tpc.org/tpce/results/tpce_advanced_sort5.asp",
      },
    ],
    specUrl:
      "https://www.tpc.org/tpc_documents_current_versions/current_specifications5.asp",
  },
  {
    slug: "tpc-h",
    name: "TPC-H",
    fullName: "TPC Benchmark H",
    category: "enterprise",
    type: "Decision Support",
    metric: "QphH@Size",
    version: "3.0.1",
    status: "active",
    summary:
      "Decision support benchmark with business-oriented ad-hoc queries and concurrent data modifications.",
    description:
      "The TPC-H is a decision support benchmark. It consists of a suite of business oriented ad-hoc queries and concurrent data modifications. The queries and the data populating the database have been chosen to have broad industry-wide relevance. This benchmark illustrates decision support systems that examine large volumes of data, execute queries with a high degree of complexity, and give answers to critical business questions. The performance metric reported by TPC-H is called the TPC-H Composite Query-per-Hour Performance Metric (QphH@Size), and reflects multiple aspects of the capability of the system to process queries. These aspects include the selected database size against which the queries are executed, the query processing power when queries are submitted by a single stream, and the query throughput when queries are submitted by multiple concurrent users. The TPC-H Price/Performance metric is expressed as Price/QphH@Size for Version 2 and Price/kQphH@Size for Version 3.",
    moreInfoLinks: [
      {
        label:
          "New TPC Benchmarks for Decision Support and Web Commerce (SIGMOD)",
        url: "http://dblp.uni-trier.de/db/journals/sigmod/sigmod29.html",
      },
    ],
    resultsLinks: [
      {
        label: "Results Spreadsheet",
        url: "https://www.tpc.org/information/results_spreadsheet5.asp",
      },
      {
        label: "Advanced Sorting and Filtering",
        url: "http://www.tpc.org/tpch/results/tpch_advanced_sort5.asp",
      },
    ],
    localResultsUrl: "/results/tpc-h",
    specUrl:
      "https://www.tpc.org/tpc_documents_current_versions/current_specifications5.asp",
  },
  {
    slug: "tpcx-ai",
    name: "TPCx-AI",
    fullName: "TPC Express Benchmark AI",
    category: "express",
    type: "AI / ML",
    metric: "AIUCpm",
    version: "2.0.0",
    status: "active",
    summary:
      "End-to-end AI benchmark measuring machine learning and data science platform performance.",
    description:
      "TPCx-AI is an end-to-end AI benchmark standard developed by the TPC. The benchmark measures the performance of an end-to-end machine learning or data science platform. The benchmark development has focused on emulating the behavior of representative industry AI solutions that are relevant in current production datacenters and cloud environments. The use cases deployed include customer segmentation, customer conversation transcription, sales forecasting, spam detection, price prediction, classification and fraud detection. The benchmark standard scales a diverse representative dataset up to Terabytes, employing training, serving and scoring phases using production datasets. The data management stages like cleansing, exploration and preprocessing mimic modern commercial pipelines used in current production environments.",
    characteristics: [
      "Terabyte-scale diverse representative datasets (text, audio, image)",
      "End-to-end ML/DL pipeline with training, serving, and scoring phases",
      "Total Cost of Ownership price-performance metric",
      "Framework and syntax agnostic use cases",
      "All results audited by independent TPC auditors",
      "Easy to run in single server or cluster configurations",
    ],
    moreInfoLinks: [
      {
        label: "TPCx-AI: An Introduction (PDF)",
        url: "https://www.tpc.org/tpcx-ai/TPCx-AI_An_Introduction_v1.3.0.pdf",
      },
    ],
    resultsLinks: [],
    specUrl:
      "https://www.tpc.org/tpc_documents_current_versions/current_specifications5.asp",
  },
  {
    slug: "tpcx-bb",
    name: "TPCx-BB",
    fullName: "TPC Express Benchmark BB (Big Bench)",
    category: "express",
    type: "Big Data Analytics",
    metric: "BBpm",
    version: "1.7.0",
    status: "active",
    summary:
      "Big Data benchmark measuring Hadoop-based system performance with SQL and ML workloads.",
    description:
      "TPCx-BB Express Benchmark BB (TPCx-BB) measures the performance of Hadoop-based Big Data systems. It measures the performance of both hardware and software components by executing 30 frequently performed analytical queries in the context of retailers with physical and online store presence. The queries are expressed in SQL for structured data and in machine learning algorithms for semi-structured and unstructured data. The SQL queries can use Hive or Spark, while the machine learning algorithms use machine learning libraries, user defined functions, and procedural programs.",
    moreInfoLinks: [
      {
        label: "BigBench: A Proposed Industry Standard Performance Benchmark",
        url: "https://link.springer.com/chapter/10.1007%2F978-3-319-15350-6_4",
      },
    ],
    resultsLinks: [
      {
        label: "Results Spreadsheet",
        url: "https://www.tpc.org/information/results_spreadsheet5.asp",
      },
      {
        label: "Advanced Sorting and Filtering",
        url: "https://www.tpc.org/tpcx-bb/results/tpcxbb_advanced_sort5.asp",
      },
    ],
    specUrl:
      "https://www.tpc.org/tpc_documents_current_versions/current_specifications5.asp",
  },
  {
    slug: "tpcx-hci",
    name: "TPCx-HCI",
    fullName: "TPC Express Benchmark HCI",
    category: "express",
    type: "Hyper-Converged Infrastructure",
    metric: "tpsHCI",
    version: "1.1.9",
    status: "active",
    summary:
      "Benchmark for hyper-converged infrastructure clusters under demanding database workloads.",
    description:
      "The TPC Express Benchmark HCI (TPCx-HCI) measures the performance of Hyper-Converged Infrastructure clusters under a demanding database workload. It stresses the virtualized hardware and software of converged storage, networking, and compute resources of the HCI platform. The TPCx-HCI benchmark is based on the TPCx-V benchmark, and uses the same kit as TPCx-V, but the results of these benchmarks are not comparable. The TPCx-HCI workload is database-centric and models many properties of cloud services, such as multiple VMs running at different load demand levels, and large fluctuations in the load level of each VM.",
    characteristics: [
      "Data Accessibility test with ungraceful node power-down during benchmark",
      "Elastic workload varying VM load by up to 16x while maintaining constant cluster load",
      "Measures efficiency of VM migration and data access uniformity across nodes",
      "Complete end-to-end benchmarking kit",
    ],
    moreInfoLinks: [
      {
        label: "User's Guide (PDF)",
        url: "https://www.tpc.org/tpc_documents_current_versions/pdf/tpcx-hci_Users_Guide_v1.1.6.pdf",
      },
    ],
    resultsLinks: [],
    specUrl:
      "https://www.tpc.org/tpc_documents_current_versions/current_specifications5.asp",
  },
  {
    slug: "tpcx-hs",
    name: "TPCx-HS",
    fullName: "TPC Express Benchmark HS (Hadoop Sort)",
    category: "express",
    type: "Big Data / Hadoop",
    metric: "HSph",
    version: "2.0.3",
    status: "active",
    summary:
      "First vendor-neutral industry standard Big Data benchmark for Hadoop ecosystems.",
    description:
      "Big Data technologies like Hadoop have become an important part of the enterprise IT ecosystem. TPC Express Benchmark HS (TPCx-HS) was developed to provide an objective measure of hardware, operating system and commercial Apache Hadoop File System API compatible software distributions, and to provide the industry with verifiable performance, price-performance and availability metrics. The Hadoop ecosystem is moving fast beyond batch processing with MapReduce. TPCx-HS V2 supports Apache Spark, MapReduce (MR2), and supports publications on traditional on-premise deployments and clouds. The TPCx-HS benchmark can be used to assess a broad range of system topologies and implementation methodologies in a technically rigorous and directly comparable, vendor-neutral manner.",
    moreInfoLinks: [
      {
        label: "Evaluating Hadoop Clusters with TPCx-HS",
        url: "https://arxiv.org/abs/1509.03486",
      },
      {
        label: "Introducing TPCx-HS: First Industry Standard for Big Data",
        url: "http://link.springer.com/chapter/10.1007/978-3-319-15350-6_1",
      },
    ],
    resultsLinks: [
      {
        label: "Results Spreadsheet",
        url: "https://www.tpc.org/information/results_spreadsheet5.asp",
      },
      {
        label: "Advanced Sorting and Filtering",
        url: "https://www.tpc.org/tpcx-hs/results/tpcxhs_advanced_sort_V25.asp?version=2",
      },
    ],
    specUrl:
      "https://www.tpc.org/tpc_documents_current_versions/current_specifications5.asp",
  },
  {
    slug: "tpcx-iot",
    name: "TPCx-IoT",
    fullName: "TPC Express Benchmark IoT",
    category: "express",
    type: "IoT Gateway",
    metric: "IoTps",
    version: "2.1.2",
    status: "active",
    summary:
      "First IoT benchmark measuring performance of IoT Gateway Systems with real-time analytics.",
    description:
      "TPCx-IoT is the first IoT benchmark specifically designed to measure the performance of IoT Gateway Systems. It enables direct comparison of different software and hardware solutions. Using the operational model of a typical electric utility provider with thousands of power substations, TPCx-IoT provides verifiable performance, price-performance and availability metrics for commercially available systems that typically ingest massive amounts of data from large numbers of devices, while running real-time analytic queries. Its flexible design allows TPCx-IoT to be used to assess a broad range of system topologies and implementation methodologies in a technically rigorous and directly comparable manner.",
    characteristics: [
      "Performance Metric: IoTps = SF/T (effective throughput capability)",
      "Price-Performance: $/kIoTps (total cost of ownership over 3 years)",
      "System availability date tracking",
    ],
    moreInfoLinks: [
      {
        label: "Introducing TPC Express Benchmark IoT (PDF)",
        url: "https://www.tpc.org/tpcx-iot/documents/Introducing_TPCx-IoT.pdf",
      },
      {
        label: "From Traditional to Big Data to IoT",
        url: "https://link.springer.com/chapter/10.1007%2F978-3-319-31409-9_1",
      },
    ],
    resultsLinks: [],
    specUrl:
      "https://www.tpc.org/tpc_documents_current_versions/current_specifications5.asp",
  },
  {
    slug: "tpcx-v",
    name: "TPCx-V",
    fullName: "TPC Express Benchmark V (Virtualization)",
    category: "express",
    type: "Virtualization",
    metric: "tpsV",
    version: "2.1.9",
    status: "active",
    summary:
      "Virtualization benchmark measuring database workload performance in virtual machines.",
    description:
      "The TPC Express Benchmark V (TPCx-V) measures the performance of a virtualized server platform under a demanding database workload. It stresses CPU and memory hardware, storage, networking, hypervisor, and the guest operating system. TPCx-V workload is database-centric and models many properties of cloud services, such as multiple VMs running at different load demand levels, and large fluctuations in the load level of each VM. Unlike previous TPC benchmarks, TPCx-V has a publicly-available, end-to-end benchmarking kit, which was developed specifically for this benchmark. It loads the databases, runs the benchmark, validates the results, and even performs many of the routine audit steps. Another unique characteristic of TPCx-V is an elastic workload that varies the load delivered to each of the VMs by as much as 16x, while maintaining a constant load at the host level.",
    moreInfoLinks: [
      {
        label: "Profiling Virtualized Databases with TPCx-V",
        url: "https://www.tpc.org/tpcx-v/resources/TPCTC2015_tpcxv_paper.pdf",
      },
      {
        label: "PostgreSQL Implementation of TPC-E and TPC-V Workloads",
        url: "https://www.tpc.org/tpcx-v/resources/TPCTC2013_tpcxv_paper.pdf",
      },
      {
        label: "User's Guide (PDF)",
        url: "https://www.tpc.org/tpc_documents_current_versions/pdf/tpcx-v_Users_Guide_v2.1.6.pdf",
      },
    ],
    resultsLinks: [],
    specUrl:
      "https://www.tpc.org/tpc_documents_current_versions/current_specifications5.asp",
  },
];

export const categoryLabels: Record<BenchmarkCategory, string> = {
  enterprise: "Enterprise Benchmarks",
  express: "Express Benchmarks",
  common: "Common Specifications",
  obsolete: "Obsolete Benchmarks",
};

export const categoryDescriptions: Record<BenchmarkCategory, string> = {
  enterprise:
    "Full-featured benchmarks for enterprise transaction processing, decision support, and data integration workloads.",
  express:
    "Streamlined, easy-to-run benchmarks for AI, Big Data, IoT, virtualization, and hyper-converged infrastructure.",
  common:
    "Shared specifications for pricing methodology and energy consumption measurement across all TPC benchmarks.",
  obsolete:
    "Historical benchmarks that have been superseded by newer standards.",
};

export function getBenchmarkBySlug(slug: string): Benchmark | undefined {
  return benchmarks.find((b) => b.slug === slug);
}

export function getBenchmarksByCategory(
  category: BenchmarkCategory,
): Benchmark[] {
  return benchmarks.filter((b) => b.category === category);
}

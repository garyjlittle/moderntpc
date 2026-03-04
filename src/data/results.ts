export interface BenchmarkResult {
  date: string;
  company: string;
  benchmark: string;
  benchmarkSlug: string;
  metric: string;
  value: string;
  pricePerformance: string;
  availableDate: string;
  url: string;
  isNew: boolean;
}

export const recentResults: BenchmarkResult[] = [
  {
    date: "02/02/26",
    company: "Lenovo",
    benchmark: "TPCx-AI",
    benchmarkSlug: "tpcx-ai",
    metric: "AIUCpm@3",
    value: "893.92",
    pricePerformance: "135.11 USD/AIUCpm",
    availableDate: "2/2/2026",
    url: "https://www.tpc.org/tpcx-ai/results/tpcxai_result_detail5.asp?id=126013001",
    isNew: true,
  },
  {
    date: "12/23/25",
    company: "TTA",
    benchmark: "TPCx-IoT",
    benchmarkSlug: "tpcx-iot",
    metric: "IoTps",
    value: "16,969,033",
    pricePerformance: "30.18 USD/kIoTps",
    availableDate: "12/23/2025",
    url: "https://www.tpc.org/tpcx-iot/results/tpcxiot_result_detail5.asp?id=125122301",
    isNew: true,
  },
  {
    date: "12/17/25",
    company: "Timecho",
    benchmark: "TPCx-IoT",
    benchmarkSlug: "tpcx-iot",
    metric: "IoTps",
    value: "24,653,819",
    pricePerformance: "19.76 USD/kIoTps",
    availableDate: "12/17/2025",
    url: "https://www.tpc.org/tpcx-iot/results/tpcxiot_result_detail5.asp?id=125120901",
    isNew: true,
  },
  {
    date: "11/17/25",
    company: "HPE",
    benchmark: "TPC-H",
    benchmarkSlug: "tpc-h",
    metric: "QphH@3,000GB",
    value: "1,700,864",
    pricePerformance: "216.31 USD/kQphH@3,000GB",
    availableDate: "5/22/2026",
    url: "https://www.tpc.org/tpch/results/tpch_result_detail5.asp?id=125111201",
    isNew: true,
  },
  {
    date: "11/17/25",
    company: "HPE",
    benchmark: "TPC-H",
    benchmarkSlug: "tpc-h",
    metric: "QphH@3,000GB",
    value: "2,500,231",
    pricePerformance: "247.03 USD/kQphH@3,000GB",
    availableDate: "5/22/2026",
    url: "https://www.tpc.org/tpch/results/tpch_result_detail5.asp?id=125111202",
    isNew: true,
  },
  {
    date: "11/17/25",
    company: "HPE",
    benchmark: "TPC-H",
    benchmarkSlug: "tpc-h",
    metric: "QphH@10,000GB",
    value: "4,036,908",
    pricePerformance: "332.00 USD/kQphH@10,000GB",
    availableDate: "5/22/2026",
    url: "https://www.tpc.org/tpch/results/tpch_result_detail5.asp?id=125111301",
    isNew: true,
  },
  {
    date: "10/01/25",
    company: "HPE",
    benchmark: "TPC-H",
    benchmarkSlug: "tpc-h",
    metric: "QphH@1,000GB",
    value: "1,531,016",
    pricePerformance: "192.37 USD/kQphH@1,000GB",
    availableDate: "10/1/2025",
    url: "https://www.tpc.org/tpch/results/tpch_result_detail5.asp?id=125093002",
    isNew: true,
  },
  {
    date: "10/01/25",
    company: "HPE",
    benchmark: "TPC-H",
    benchmarkSlug: "tpc-h",
    metric: "QphH@3,000GB",
    value: "951,753",
    pricePerformance: "241.17 USD/kQphH@3,000GB",
    availableDate: "10/1/2025",
    url: "https://www.tpc.org/tpch/results/tpch_result_detail5.asp?id=125093001",
    isNew: true,
  },
];

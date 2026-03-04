export interface Specification {
  benchmark: string;
  version: string;
  specPdfUrl: string;
  sourceCodeUrl: string | null;
  category: "active" | "common" | "documents" | "obsolete";
}

export const specifications: Specification[] = [
  {
    benchmark: "TPC-C",
    version: "5.11.0",
    specPdfUrl:
      "https://www.tpc.org/TPC_Documents_Current_Versions/pdf/tpc-c_v5.11.0.pdf",
    sourceCodeUrl: null,
    category: "active",
  },
  {
    benchmark: "TPC-DS",
    version: "4.0.0",
    specPdfUrl:
      "https://www.tpc.org/TPC_Documents_Current_Versions/pdf/TPC-DS_v4.0.0.pdf",
    sourceCodeUrl:
      "https://www.tpc.org/TPC_Documents_Current_Versions/download_programs/tools-download-request5.asp?bm_type=TPC-DS&bm_vers=4.0.0&mode=CURRENT-ONLY",
    category: "active",
  },
  {
    benchmark: "TPC-E",
    version: "1.14.0",
    specPdfUrl:
      "https://www.tpc.org/TPC_Documents_Current_Versions/pdf/TPC-E_v1.14.0.pdf",
    sourceCodeUrl:
      "https://www.tpc.org/TPC_Documents_Current_Versions/download_programs/tools-download-request5.asp?bm_type=TPC-E&bm_vers=1.14.0&mode=CURRENT-ONLY",
    category: "active",
  },
  {
    benchmark: "TPC-H",
    version: "3.0.1",
    specPdfUrl:
      "https://www.tpc.org/TPC_Documents_Current_Versions/pdf/TPC-H_v3.0.1.pdf",
    sourceCodeUrl:
      "https://www.tpc.org/TPC_Documents_Current_Versions/download_programs/tools-download-request5.asp?bm_type=TPC-H&bm_vers=3.0.1&mode=CURRENT-ONLY",
    category: "active",
  },
  {
    benchmark: "TPC-Pricing",
    version: "2.9.0",
    specPdfUrl:
      "https://www.tpc.org/TPC_Documents_Current_Versions/pdf/TPC-Pricing_v2.9.0.pdf",
    sourceCodeUrl: null,
    category: "common",
  },
  {
    benchmark: "TPCx-AI",
    version: "2.0.0",
    specPdfUrl:
      "https://www.tpc.org/TPC_Documents_Current_Versions/pdf/TPCx-AI_v2.0.0.pdf",
    sourceCodeUrl:
      "https://www.tpc.org/TPC_Documents_Current_Versions/download_programs/tools-download-request5.asp?bm_type=TPCX-AI&bm_vers=2.0.0&mode=CURRENT-ONLY",
    category: "active",
  },
  {
    benchmark: "TPCx-BB",
    version: "1.7.0",
    specPdfUrl:
      "https://www.tpc.org/TPC_Documents_Current_Versions/pdf/TPCX-BB_v1.7.0.pdf",
    sourceCodeUrl:
      "https://www.tpc.org/TPC_Documents_Current_Versions/download_programs/tools-download-request5.asp?bm_type=TPCX-BB&bm_vers=1.7.0&mode=CURRENT-ONLY",
    category: "active",
  },
  {
    benchmark: "TPCx-HCI",
    version: "1.1.9",
    specPdfUrl:
      "https://www.tpc.org/TPC_Documents_Current_Versions/pdf/TPCX-HCI_v1.1.9.pdf",
    sourceCodeUrl:
      "https://www.tpc.org/TPC_Documents_Current_Versions/download_programs/tools-download-request5.asp?bm_type=TPCX-HCI&bm_vers=1.1.9&mode=CURRENT-ONLY",
    category: "active",
  },
  {
    benchmark: "TPCx-HS",
    version: "2.0.3",
    specPdfUrl:
      "https://www.tpc.org/TPC_Documents_Current_Versions/pdf/TPCX-HS_v2.0.3.pdf",
    sourceCodeUrl:
      "https://www.tpc.org/TPC_Documents_Current_Versions/download_programs/tools-download-request5.asp?bm_type=TPCX-HS&bm_vers=2.0.3&mode=CURRENT-ONLY",
    category: "active",
  },
  {
    benchmark: "TPCx-IoT",
    version: "2.1.2",
    specPdfUrl:
      "https://www.tpc.org/TPC_Documents_Current_Versions/pdf/TPCX-IOT_v2.1.2.pdf",
    sourceCodeUrl:
      "https://www.tpc.org/TPC_Documents_Current_Versions/download_programs/tools-download-request5.asp?bm_type=TPCX-IOT&bm_vers=2.1.2&mode=CURRENT-ONLY",
    category: "active",
  },
  {
    benchmark: "TPCx-V",
    version: "2.1.9",
    specPdfUrl:
      "https://www.tpc.org/TPC_Documents_Current_Versions/pdf/TPCx-V_v2.1.9.pdf",
    sourceCodeUrl:
      "https://www.tpc.org/TPC_Documents_Current_Versions/download_programs/tools-download-request5.asp?bm_type=TPCX-V&bm_vers=2.1.9&mode=CURRENT-ONLY",
    category: "active",
  },
  {
    benchmark: "TPC-Energy",
    version: "1.5.0",
    specPdfUrl:
      "https://www.tpc.org/TPC_Documents_Current_Versions/pdf/TPC-Energy_v1.5.0.pdf",
    sourceCodeUrl:
      "https://www.tpc.org/TPC_Documents_Current_Versions/download_programs/tools-download-request5.asp?bm_type=TPC-Energy&bm_vers=1.5.0&mode=CURRENT-ONLY",
    category: "common",
  },
  {
    benchmark: "Bylaws",
    version: "2.11.0",
    specPdfUrl:
      "https://www.tpc.org/TPC_Documents_Current_Versions/pdf/Bylaws_v2.11.0.pdf",
    sourceCodeUrl: null,
    category: "documents",
  },
  {
    benchmark: "EULA",
    version: "2.2.0",
    specPdfUrl:
      "https://www.tpc.org/TPC_Documents_Current_Versions/txt/EULA_v2.2.0.txt",
    sourceCodeUrl: null,
    category: "documents",
  },
  {
    benchmark: "Policies",
    version: "6.19.0",
    specPdfUrl:
      "https://www.tpc.org/TPC_Documents_Current_Versions/pdf/Policies_v6.19.pdf",
    sourceCodeUrl: null,
    category: "documents",
  },
  {
    benchmark: "Membership",
    version: "1.8.0",
    specPdfUrl:
      "https://www.tpc.org/TPC_Documents_Current_Versions/pdf/Membership_v1.8.0.pdf",
    sourceCodeUrl: null,
    category: "documents",
  },
  {
    benchmark: "TPC-A",
    version: "2.0.0",
    specPdfUrl:
      "https://www.tpc.org/TPC_Documents_Current_Versions/pdf/TPC-A_v2.0.0.pdf",
    sourceCodeUrl: null,
    category: "obsolete",
  },
  {
    benchmark: "TPC-B",
    version: "2.0.0",
    specPdfUrl:
      "https://www.tpc.org/TPC_Documents_Current_Versions/pdf/tpc-b_v2.0.0.pdf",
    sourceCodeUrl: null,
    category: "obsolete",
  },
  {
    benchmark: "TPC-D",
    version: "2.1.0",
    specPdfUrl:
      "https://www.tpc.org/TPC_Documents_Current_Versions/pdf/tpc-d_v2.1.0.pdf",
    sourceCodeUrl: null,
    category: "obsolete",
  },
  {
    benchmark: "TPC-DI",
    version: "1.1.0",
    specPdfUrl:
      "https://www.tpc.org/TPC_Documents_Current_Versions/pdf/TPC-DI_v1.1.0.pdf",
    sourceCodeUrl:
      "https://www.tpc.org/TPC_Documents_Current_Versions/download_programs/tools-download-request5.asp?bm_type=TPC-DI&bm_vers=1.1.0&mode=CURRENT-ONLY",
    category: "obsolete",
  },
  {
    benchmark: "TPC-R",
    version: "2.1.0",
    specPdfUrl:
      "https://www.tpc.org/TPC_Documents_Current_Versions/pdf/tpc-r_v2.1.0.pdf",
    sourceCodeUrl: null,
    category: "obsolete",
  },
  {
    benchmark: "TPC-VMS",
    version: "1.2.0",
    specPdfUrl:
      "https://www.tpc.org/TPC_Documents_Current_Versions/pdf/TPC-VMS_V1.2.0.pdf",
    sourceCodeUrl: null,
    category: "obsolete",
  },
  {
    benchmark: "TPC-W",
    version: "2.0.0",
    specPdfUrl:
      "https://www.tpc.org/TPC_Documents_Current_Versions/pdf/tpc-w_v2.0.0.pdf",
    sourceCodeUrl: null,
    category: "obsolete",
  },
];

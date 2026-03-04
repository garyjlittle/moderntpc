export interface Conference {
  year: number;
  location: string;
  collocatedWith: string;
  pageUrl: string;
  proceedingsUrl?: string;
  dblpUrl?: string;
}

export const conferences: Conference[] = [
  {
    year: 2026,
    location: "Boston, United States",
    collocatedWith: "VLDB 2026",
    pageUrl: "https://www.tpc.org/tpctc/tpctc2026/default5.asp",
  },
  {
    year: 2025,
    location: "London, United Kingdom",
    collocatedWith: "VLDB 2025",
    pageUrl: "https://www.tpc.org/tpctc/tpctc2025/default5.asp",
  },
  {
    year: 2024,
    location: "Guangzhou, PRC",
    collocatedWith: "VLDB 2024",
    pageUrl: "https://www.tpc.org/tpctc/tpctc2024/default5.asp",
    proceedingsUrl:
      "https://link.springer.com/book/10.1007/978-3-031-93858-0",
    dblpUrl: "https://dblp.org/db/conf/tpctc/tpctc2024.html",
  },
  {
    year: 2023,
    location: "Vancouver, Canada",
    collocatedWith: "VLDB 2023",
    pageUrl: "https://www.tpc.org/tpctc/tpctc2023/default5.asp",
    proceedingsUrl:
      "https://link.springer.com/book/10.1007/978-3-031-68031-1",
    dblpUrl: "https://dblp.org/db/conf/tpctc/tpctc2023.html",
  },
  {
    year: 2022,
    location: "Sydney, Australia",
    collocatedWith: "VLDB 2022",
    pageUrl: "https://www.tpc.org/tpctc/tpctc2022/default5.asp",
    proceedingsUrl:
      "https://link.springer.com/book/10.1007/978-3-031-29576-8",
    dblpUrl: "https://dblp.org/db/conf/tpctc/tpctc2022.html",
  },
  {
    year: 2021,
    location: "Copenhagen, Denmark",
    collocatedWith: "VLDB 2021",
    pageUrl: "https://www.tpc.org/tpctc/tpctc2021/default5.asp",
    proceedingsUrl:
      "https://link.springer.com/book/10.1007/978-3-030-94437-7",
    dblpUrl: "https://dblp.org/db/conf/tpctc/tpctc2021.html",
  },
  {
    year: 2020,
    location: "Tokyo, Japan",
    collocatedWith: "VLDB 2020",
    pageUrl: "https://www.tpc.org/tpctc/tpctc2020/default5.asp",
    proceedingsUrl:
      "https://link.springer.com/book/10.1007/978-3-030-84924-5",
    dblpUrl: "https://dblp.org/db/conf/tpctc/tpctc2020.html",
  },
  {
    year: 2019,
    location: "Los Angeles, USA",
    collocatedWith: "VLDB 2019",
    pageUrl: "https://www.tpc.org/tpctc/tpctc2019/default5.asp",
    proceedingsUrl: "https://www.springer.com/gp/book/9783030550233",
    dblpUrl: "https://dblp.org/db/conf/tpctc/tpctc2019.html",
  },
  {
    year: 2018,
    location: "Rio de Janeiro, Brazil",
    collocatedWith: "VLDB 2018",
    pageUrl: "https://www.tpc.org/tpctc/tpctc2018/default5.asp",
    proceedingsUrl:
      "https://link.springer.com/book/10.1007%2F978-3-030-11404-6",
    dblpUrl: "https://dblp.org/db/conf/tpctc/tpctc2018.html",
  },
  {
    year: 2017,
    location: "Munich, Germany",
    collocatedWith: "VLDB 2017",
    pageUrl: "https://www.tpc.org/tpctc/tpctc2017/default5.asp",
    proceedingsUrl: "http://www.springer.com/us/book/9783319724003",
    dblpUrl: "https://dblp1.uni-trier.de/db/conf/tpctc/tpctc2017.html",
  },
  {
    year: 2016,
    location: "New Delhi, India",
    collocatedWith: "VLDB 2016",
    pageUrl: "https://www.tpc.org/tpctc/tpctc2016/default5.asp",
    proceedingsUrl:
      "http://link.springer.com/book/10.1007%2F978-3-319-54334-5",
    dblpUrl: "http://dblp1.uni-trier.de/db/conf/tpctc/tpctc2016.html",
  },
  {
    year: 2015,
    location: "Kohala Coast, USA",
    collocatedWith: "VLDB 2015",
    pageUrl: "https://www.tpc.org/tpctc/tpctc2015/default5.asp",
    proceedingsUrl: "http://www.springer.com/gp/book/9783319153490",
    dblpUrl: "http://dblp1.uni-trier.de/db/conf/tpctc/tpctc2015.html",
  },
  {
    year: 2014,
    location: "Hangzhou, PRC",
    collocatedWith: "VLDB 2014",
    pageUrl: "https://www.tpc.org/tpctc/tpctc2014/default5.asp",
    proceedingsUrl: "http://www.springer.com/gp/book/9783319153490",
    dblpUrl: "http://dblp1.uni-trier.de/db/conf/tpctc/tpctc2014.html",
  },
  {
    year: 2013,
    location: "Riva del Garda, Italy",
    collocatedWith: "VLDB 2013",
    pageUrl: "https://www.tpc.org/tpctc/tpctc2013/default5.asp",
    proceedingsUrl:
      "http://www.springer.com/computer/communication+networks/book/978-3-319-04935-9",
    dblpUrl: "http://dblp1.uni-trier.de/db/conf/tpctc/tpctc2013.html",
  },
  {
    year: 2012,
    location: "Istanbul, Turkey",
    collocatedWith: "VLDB 2012",
    pageUrl: "https://www.tpc.org/tpctc/tpctc2012/default5.asp",
    proceedingsUrl:
      "http://www.springer.com/computer/communication+networks/book/978-3-642-36726-7",
    dblpUrl: "http://dblp1.uni-trier.de/db/conf/tpctc/tpctc2012.html",
  },
  {
    year: 2011,
    location: "Seattle, USA",
    collocatedWith: "VLDB 2011",
    pageUrl: "https://www.tpc.org/tpctc/tpctc2011/default5.asp",
    proceedingsUrl:
      "http://www.springer.com/computer/communication+networks/book/978-3-642-32626-4",
    dblpUrl: "http://dblp1.uni-trier.de/db/conf/tpctc/tpctc2011.html",
  },
  {
    year: 2010,
    location: "Singapore",
    collocatedWith: "VLDB 2010",
    pageUrl: "https://www.tpc.org/tpctc/tpctc2010/default5.asp",
    proceedingsUrl:
      "http://www.springer.com/computer/communication+networks/book/978-3-642-18205-1",
    dblpUrl: "http://dblp1.uni-trier.de/db/conf/tpctc/tpctc2010.html",
  },
  {
    year: 2009,
    location: "Lyon, France",
    collocatedWith: "VLDB 2009",
    pageUrl: "https://www.tpc.org/tpctc/tpctc2009/default5.asp",
    proceedingsUrl:
      "http://www.springer.com/computer/hardware/book/978-3-642-10423-7",
    dblpUrl: "http://dblp1.uni-trier.de/db/conf/tpctc/tpctc2009.html",
  },
];

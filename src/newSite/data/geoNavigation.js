export const geoLinks = [
  ["GEO 营销服务", "/geo.html"],
  ["GEO产品能力", "/geo-functions.html"],
  ["运营服务", "/geo-service.html", false],
  ["出海 GEO", "/geo-overseas.html", false],
  ["诊断报告", "/geo-report.html", false]
];

export const isGeoPage = (path) => geoLinks.some(([, url]) => url === path);

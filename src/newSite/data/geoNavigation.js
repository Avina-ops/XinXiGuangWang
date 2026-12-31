export const geoLinks = [
  ["GEO 概览", "/geo.html"],
  ["产品功能", "/geo-functions.html"],
  ["运营服务", "/geo-service.html"],
  ["出海 GEO", "/geo-overseas.html"],
  ["诊断报告", "/geo-report.html"]
];

export const isGeoPage = (path) => geoLinks.some(([, url]) => url === path);

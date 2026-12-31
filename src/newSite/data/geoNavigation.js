export const geoLinks = [
  ["GEO营销服务（新）", "/geo-new.html"],
  ["GEO营销服务（旧）", "/geo-old.html"],
  ["GEO产品能力", "/geo-functions.html"],
  ["运营服务", "/geo-service.html"],
  ["出海 GEO", "/geo-overseas.html"],
  ["诊断报告", "/geo-report.html"]
];

export const isGeoPage = (path) => geoLinks.some(([, url]) => url === path);

for(const row of careerHistoryRows){const guide=careerGuide25Rows[row.code];if(guide)Object.assign(row,guide)}
const careerBank=[...careerArchiveRows,...careerHistoryRows];
const careerDescriptionsFor=period=>period==='2025/1'?careerDescriptions25:period==='2026/1'?careerCodeDescriptions:{};
const careerAreasFor=period=>period==='2025/1'?careerAreas25:period==='2026/1'?careerGraduationAreas:{};

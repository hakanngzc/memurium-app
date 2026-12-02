// Completed activities, not page visits. Unique task IDs keep repeated attempts from inflating progress.
const labTaskCounts={line:1,fraction:1,order:6,map:4,timeline:4,civics:3,spellingLab:4,workLab:6,ottomanLab:6,similarityLab:6,pythagorasLab:1};
function validLabTask(tool,task){return Object.prototype.hasOwnProperty.call(labTaskCounts,tool)&&Number.isInteger(task)&&task>=0&&task<labTaskCounts[tool]}
function cleanLabProgress(input){const out=[],seen=new Set();for(const x of Array.isArray(input)?input:[]){if(!x||!levels.includes(x.level)||!validLabTask(x.tool,x.task)||!/^\d{4}-\d{2}-\d{2}$/.test(x.day))continue;const key=x.level+'|'+x.tool+'|'+x.task;if(seen.has(key))continue;seen.add(key);out.push({level:x.level,tool:x.tool,task:x.task,day:x.day})}return out}
function labRecord(tool,task){if(!s.done||!validLabTask(tool,task)||s.labProgress.some(x=>x.level===s.level&&x.tool===tool&&x.task===task))return false;s.labProgress.push({level:s.level,tool,task,day:dayKey()});save();return true}
function labCount(tool){return s.labProgress.filter(x=>x.level===s.level&&x.tool===tool).length}
function labProgressLabel(tool){return labCount(tool)+'/'+labTaskCounts[tool]+' tamamlandı'}
function labRecordExperiment(){if(labMode==='line'||labMode==='fraction'||labMode==='pythagorasLab'){labRecord(labMode,0);labRender()}}

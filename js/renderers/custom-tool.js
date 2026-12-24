/* Custom tool mount point: a subject section of type "custom" renders its own interactive tool here.
   Register a mount function as window.M37_CUSTOM_TOOLS[subjectId + ":" + sectionId]. */
window.M37_CUSTOM_TOOLS = window.M37_CUSTOM_TOOLS || {};
function customToolView(subj, sec){
  return '<section><h2>' + esc(sec.title) + '</h2><div id="custom-tool-mount"></div></section>';
}
function mountCustomTool(subj, sec){
  var fn = window.M37_CUSTOM_TOOLS[subj.id + ":" + sec.id];
  var mount=document.getElementById('custom-tool-mount');
  if(typeof fn!=='function'||!mount)throw new Error('Course tool not registered: '+subj.id+':'+sec.id);
  fn(mount);
}

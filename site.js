'use strict';
const release=window.backroomsRelease;
const entries=document.querySelector('#versions');
const latest=document.querySelector('#latest');
function update(releases){
  if(!releases.length)return;
  entries.replaceChildren(...releases.map(item=>{
    const article=document.createElement('article');
    const title=document.createElement('h3');
    title.textContent='Version '+item.version;
    const date=document.createElement('time');
    date.dateTime=item.date;date.textContent=item.date;
    const details=document.createElement('p');details.textContent=item.notes;
    article.append(title,date,details);
    return article;
  }));
  latest.textContent='Version '+releases[0].version+' · '+releases[0].date;
}
if(release){
  update([release]);
  document.querySelector('[data-download]').href=release.download;
  if(release.repo){
    fetch('https://api.github.com/repos/'+release.repo+'/releases?per_page=12')
      .then(response=>response.ok?response.json():[])
      .then(list=>update((Array.isArray(list)?list:[]).filter(entry=>!entry.draft&&!entry.prerelease&&/^v\d+\.\d+\.\d+$/.test(entry.tag_name))
        .map(entry=>({version:entry.tag_name.slice(1),date:entry.published_at.slice(0,10),notes:entry.body||entry.name}))))
      .catch(()=>{});
  }
}


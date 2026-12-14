function afficherParcours(n,avant,ancien){
 const lieux={
  1:['Maison de quartier Les Bains-Douches','Parc Micaud · Besançon',[['bains','Les Bains-Douches'],['micaud','Parc Micaud']],[
   ['Accès','micaud-acces','Environ 1 km le long du Doubs, de la maison de quartier jusqu’au parc.'],
   ['Circuit','micaud-circuit','Environ 1 km dans le parc. Le départ et l’arrivée sont proches, côté ouest du parc.'],
   ['Plan à pied',null,'Autre trajet à pied par les rues du quartier · 1,1 km, environ 14 min.']]],
  2:['Maison de quartier des Prés de Vaux','Parcours de santé de Brégille',[['bregille','Les agrès de Brégille']],[
   ['Accès','bregille-acces','Depuis les Prés de Vaux, monter vers le départ des ateliers en forêt.'],
   ['Circuit','bregille-circuit','Environ 1 km entre les agrès, du point vert à la clairière signalée par le damier.'],
   ['Plan à pied',null,'Accès par le Grand Désert de Brégille · 2 km, environ 38 min.']]],
  3:['Chemin de la Chaille · Point vert','Bas du sentier · Repère à damier',[['chaille','Bois de la Chaille']],[
   ['Circuit',null,'Environ 1 km. Remonter le chemin, faire la boucle en forêt, puis redescendre au-delà du point de départ.']]],
  4:['Maison de quartier Montrapon–Fontaine-Écu','Aire AIRFIT · Campus de la Bouloie',[['montrapon','Maison de quartier'],['airfit','Station AIRFIT']],[
   ['Accès','airfit-acces','Environ 1 km entre la maison de quartier et les agrès de l’UFR STAPS, près de la résidence Colette.'],
   ['Plan à pied',null,'Itinéraire piéton par la rue Kepler · 900 m, environ 13 min.']]],
  5:['Cul des Prés · Entrée du sentier','Forêt de Chailluz · Jonction des sentiers',[['chailluz','Forêt de Chailluz']],[
   ['Circuit','chailluz-circuit','Environ 1 km. Le parcours part de la lisière au point vert et se termine au damier, à la jonction des deux boucles.'],
   ['Plan du site','chailluz-plan','Panneau d’accueil du Cul des Prés. Le plan du site permet de repérer les chemins et les agrès.']]],
  6:['Salle de musculation · UFR STAPS','',[['ufr','Salle de l’UFR STAPS']],[]]
 };
 const [depart,arrivee,photos,cartes]=lieux[n],bloc=document.createElement('section');
 bloc.className='traj'+(arrivee?'':' interieur');
 bloc.setAttribute('aria-label','Lieu et itinéraire');
 const src=id=>'parcours/'+id+'.jpg';
 bloc.innerHTML=`<div class="traj-info"><h2>${arrivee?'Départ et arrivée':'Lieu de la séance'}</h2>
 <div class="traj-stops"><div><small>${arrivee?'Départ':'Sur place'}</small><strong>${depart}</strong></div>
 ${arrivee?`<div><small>Arrivée</small><strong>${arrivee}</strong></div>`:'<div><small>Trajet</small><strong>Départ et arrivée à préciser</strong></div>'}</div>
 ${arrivee?`<div class="traj-photos"></div>`:''}</div>
 ${arrivee?`<div class="traj-map"><div class="traj-bar"><h3>Tracé Strava</h3><div role="group" aria-label="Choisir la carte"></div></div>
 <button class="traj-shot" type="button"><img alt=""><span>Agrandir ↗</span></button><p aria-live="polite"></p></div>`:'<div class="traj-photos"></div>'}`;
 avant.before(bloc);
 const guide=document.createElement('details');
 guide.className='guide-ppg';
 guide.innerHTML='<summary>Échauffement et retour au calme</summary><div><p><strong>Mobilité articulaire</strong>Des chevilles aux épaules, commence par de petits mouvements. Augmente progressivement leur amplitude pour préparer les articulations.</p><p><strong>Cardio</strong>'+ 'Marche sur place, puis monte progressivement les genoux.'+' Accélère juste assez pour sentir ton souffle changer tout en pouvant parler.</p><p><strong>Retour au calme</strong>Ralentis progressivement et relâche les épaules. En fin de séance, tu trouveras des étirements adaptés aux muscles sollicités.</p></div>';
 if(n===5)guide.innerHTML='<summary>Accueil et échauffement · 10 min</summary><p>Présente le parcours et les niveaux au groupe. Marche activement vers le premier agrès. Lance ensuite les deux vidéos pour mobiliser les articulations (2 min) puis accélérer progressivement le rythme (3 min).</p>';
 bloc.before(guide);
 function agrandir(img){
  const dlg=document.createElement('dialog');dlg.className='traj-dialog';dlg.setAttribute('aria-label',img.alt);
  dlg.innerHTML='<div><strong></strong><button type="button">Fermer ×</button></div>';
  dlg.querySelector('strong').textContent=img.alt;dlg.append(img.cloneNode());document.body.append(dlg);
  dlg.querySelector('button').onclick=()=>dlg.close();dlg.onclick=e=>{if(e.target===dlg)dlg.close()};
  dlg.onclose=()=>dlg.remove();dlg.showModal();
 }
 photos.forEach(([id,label])=>{
  const b=document.createElement('button');b.type='button';b.setAttribute('aria-label','Agrandir · '+label);
  b.innerHTML=`<img alt="${label}" src="${src(id)}"><span>${label}</span>`;
  b.onclick=()=>agrandir(b.querySelector('img'));bloc.querySelector('.traj-photos').append(b)
 });
 if(!arrivee)return;
 const shot=bloc.querySelector('.traj-shot'),img=shot.querySelector('img'),bar=bloc.querySelector('.traj-bar div');
 shot.onclick=()=>agrandir(img);
 function choisir(i){
  const [nom,id,description]=cartes[i],strava=nom==='Circuit'||nom==='Accès';
  bloc.querySelector('h3').textContent=strava?'Tracé Strava':nom;
  img.src=id?src(id):ancien.img;img.alt=nom+' · '+(nom==='Circuit'?photos.at(-1)[1]:depart+' → '+arrivee);
  bloc.querySelector('p').textContent=description;
  Array.from(bar.children).forEach((el,j)=>el.setAttribute('aria-pressed',j===i));
 }
 if(cartes.length>1)cartes.forEach(([nom],i)=>{const b=document.createElement('button');b.type='button';b.textContent=nom;b.onclick=()=>choisir(i);bar.append(b)});
 choisir(0);
}

function finDeSeance(n){
 const gestes=[
 ['Mollets','Mains contre un mur, recule un pied. Garde le talon au sol et fléchis doucement le genou avant.'],
 ['Quadriceps','Avec une main en appui, rapproche le talon de la fesse. Garde les genoux côte à côte.'],
 ['Arrière des cuisses','Assis au bord d’une chaise stable, avance un talon. Incline légèrement le buste en gardant le dos droit.'],
 ['Épaules','Passe un bras devant la poitrine et rapproche-le doucement du buste avec l’autre main.'],
 ['Pectoraux','Pose un avant-bras contre un mur, coude à hauteur d’épaule. Tourne doucement le buste du côté opposé.']
 ];
 const choix={1:[0,1,3],2:[0,1,4],3:[3],4:[0,3,4],6:[2,3,4]};
 const d=document.createElement('details');
 d.className='guide-ppg';
 d.innerHTML='<summary>Retour au calme · Étirements</summary><p>Marche lentement et laisse ton souffle se calmer. Si tu le souhaites, choisis un étirement. Tiens chaque position quelques respirations de chaque côté, sans à-coups ni douleur.</p><div>'+choix[n].map(i=>'<p><strong>'+gestes[i][0]+'</strong>'+gestes[i][1]+'</p>').join('')+'</div>';
 document.querySelector('.pn').before(d);
}

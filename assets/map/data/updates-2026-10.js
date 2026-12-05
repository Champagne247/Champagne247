(function(){
  const rows = [["2026-10-26","family-cruise-planning-2026","Family Vacation • Cruise Plans","A family cruise is coming up. Looking forward to making new memories and sharing the adventure after everyone returns.","next","family",["family","travel"]],["2026-10-25","family-game-night-2026","Family Time • Mexican Train","An evening of Mexican Train dominoes, conversation, laughter and family time.","done","family",["family"]],["2026-10-24","pops-birthday-2026","Happy 77th Birthday, Pops!","Celebrating Pops, our family's adventures, and the generations of coaching, flying and learning together.","done","family",["family","freeflight"]],["2026-10-25","nova-phone-reuse-2026","NOVA • Old Phones, New Possibilities","Exploring how an older phone could be repurposed as a camera, screen or computing platform for an affordable AI robot.","progress","creator",["creator","professional"]],["2026-10-24","nova-rocky-community-2026","NOVA • Learning From Rocky's Creator","Following Casey Grothaus's Rocky robot build and studying its open-source software, expressive face, camera, voice and pan-tilt controls as references for our own original NOVA prototype.","progress","creator",["creator"]],["2026-10-24","freeflight-mexico-cv-2026","Freeflight • Preparing for Future Instructor Opportunities","Exploring seasonal hang-gliding opportunities and what experience and qualifications would be needed to work toward teaching freeflight.","goal","freeflight",["freeflight","professional","travel"]],["2026-10-23","family-finance-education-2026","Learning Together • Chart Reading and Market Education","Sharing lessons about chart trends, higher lows, risk and patience with family as an educational activity.","done","family",["family","creator"]],["2026-10-23","sound-system-work-2026","Technical Services • Sound Systems","Researching audio systems and installation opportunities, drawing on years of experience with electronics and technical work.","progress","professional",["professional"]],["2026-10-23","laundromat-research-2026","Exploring Small Business Opportunities","Learning how to evaluate a potential laundromat business using operating costs, financial statements, maintenance and profitability.","progress","professional",["professional"]],["2026-10-20","family-tree-climbing-2026","Family Adventure • Climbing and Tree Nets","Exploring a family tree-net build that combines climbing skills, creativity, fabrication and outdoor fun.","progress","family",["family","fitness","creator"]],["2026-10-24","family-homecoming-2026","Family Milestone • Homecoming","Celebrating a family homecoming milestone and the little details that make the occasion memorable.","done","family",["family"]],["2026-10-26","map-timeline-refresh-2026","My Life M.A.P. • Keeping the Living Vision Board Current","Refreshing the public My Life timeline to reflect current work, family milestones, flying goals and the NOVA robotics build. Capturing the journey as it happens.","progress","creator",["creator","family","professional"]]];
  const d = window.MAP_DATA;
  if (!d || !Array.isArray(d.entries)) return;
  const existing = new Set(d.entries.map(e => e.id));
  const added = new Set();
  for (const [date,id,title,story,status,primaryCategory,categories] of rows) {
    // Retired duplicate: the completed trip lives at family-holiday-cruise-2026.
    if (id === "family-cruise-planning-2026" || existing.has(id)) continue;
    added.add(id);
    const at = date + "T12:00:00-05:00";
    d.entries.push({schemaVersion:"1.0.0",type:"life-entry",id,authorId:"christopher-champagne",title,story,status,lifecycle:"published",visibility:"public",createdAt:at,updatedAt:"2026-10-26T12:00:00-05:00",eventAt:at,datetime:at,displayDate:date,primaryCategory,categories,locations:[],media:[],hashtags:["MyLife","MyMAP"],links:[],distribution:{destinations:["map"],state:"published",published:{}},platforms:["map"]});
  }
  // Verified reference links and illustrative category images (not event photographs).
  const resources = {
    "nova-rocky-community-2026":[["Rocky open-source project","https://github.com/cgro00/desk-robot"],["NOVA adaptation plan","https://github.com/Champagne247/Champagne247/blob/main/NOVA/prototypes/expressive-head-rocky-adaptation.md"]],
    "nova-phone-reuse-2026":[["NOVA build preparation","https://github.com/Champagne247/Champagne247/blob/main/NOVA/planning/build-readiness.md"]],
    "map-timeline-refresh-2026":[["Explore My M.A.P.","/Champagne247/explore/"]],
    "sound-system-work-2026":[["CC's Technical Services","https://ccstechnicalservices.com/"]]
  };
  for (const entry of d.entries) {
    if (resources[entry.id] && added.has(entry.id)) {
      entry.links = resources[entry.id].map(([label,url])=>({label,url}));
    }
  }
  const cruise = d.entries.find(e => e.id === 'family-holiday-cruise-2026');
  const cruisePlan = d.entries.find(e => e.id === 'family-cruise-planning-2026');
  if (cruise && cruisePlan && added.has(cruisePlan.id)) {
    cruisePlan.media = JSON.parse(JSON.stringify(cruise.media || []));
    cruisePlan.links = JSON.parse(JSON.stringify(cruise.links || []));
  }

  // Subject-specific references requested during the October 29 walkthrough.
  // Apply only to newly added supplement rows; reviewed exports remain authoritative.
  const subjectUpdates = {
    "nova-phone-reuse-2026": {
      story: "Researching PhoneBot from UCLA’s RoMeLa team: a walking robot that reuses an Android phone for sensing and computing. It is a reference for our old-phone experiments, not hardware we have built or tested.",
      links: [{label:"PhoneBot · project, demonstrations and hardware",url:"https://phonebot.dev/"},{label:"PhoneBot · research paper",url:"https://arxiv.org/abs/2610.08737"},{label:"NOVA build preparation",url:"https://github.com/Champagne247/Champagne247/blob/main/NOVA/planning/build-readiness.md"}]
    },
    "nova-rocky-community-2026": {
      media: [{type:"image",url:"https://raw.githubusercontent.com/cgro00/desk-robot/main/docs/rocky.jpg",caption:"Rocky V2 · Casey’s actual desk-robot build",alt:"Rocky V2 desk robot with expressive eyes and a pan-tilt neck",provenance:{kind:"official",actualSubject:true,sourceUrl:"https://github.com/cgro00/desk-robot",credit:"Copyright (c) 2026 Casey (github.com/cgro00) · MIT License",licenseUrl:"https://github.com/cgro00/desk-robot/blob/main/LICENSE"}}]
    },
    "freeflight-mexico-cv-2026": {
      story: "Exploring Wills Wing Flight School’s seasonal opportunity in Valle de Bravo and the experience and qualifications needed to work toward teaching hang gliding. This remains an aspiration, not a confirmed teaching appointment.",
      links: [{label:"Wills Wing Flight School",url:"https://willswing.org/wills-wing-flight-school/"},{label:"Valle de Bravo",url:"https://willswing.org/valle-de-bravo-mexico/"}]
    }
  };
  for (const entry of d.entries) {
    if (added.has(entry.id) && subjectUpdates[entry.id]) {
      Object.assign(entry, subjectUpdates[entry.id], {updatedAt:"2026-10-29T14:00:00-05:00"});
    }
  }


  // Chris supplied and approved these actual Homecoming 2026 photos on October 30.
  const homecoming=d.entries.find(e=>e.id==='family-homecoming-2026');
  if(homecoming){
    homecoming.title='Aiden & Zachary • Homecoming 2026';
    homecoming.story='Looking sharp—Aiden and Zachary getting ready to head to Homecoming 2026. Navy and paisley, red and gold, and a proud family moment before the dance.';
    homecoming.media=[{"type":"image","url":"/Champagne247/assets/map/photos/homecoming-2026-wide.webp","caption":"The twins heading to Homecoming 2026.","alt":"Aiden and Zachary wearing suits outdoors before Homecoming 2026","provenance":{"kind":"own","actualSubject":true,"credit":"Christopher Champagne"}},{"type":"image","url":"/Champagne247/assets/map/photos/homecoming-2026-portrait.webp","caption":"Looking sharp before the dance.","alt":"Aiden and Zachary wearing suits outdoors before Homecoming 2026","provenance":{"kind":"own","actualSubject":true,"credit":"Christopher Champagne"}},{"type":"image","url":"/Champagne247/assets/map/photos/homecoming-2026-full.webp","caption":"Homecoming 2026—from the suits to the shoes.","alt":"Aiden and Zachary wearing suits outdoors before Homecoming 2026","provenance":{"kind":"own","actualSubject":true,"credit":"Christopher Champagne"}}];
    homecoming.updatedAt='2026-10-30T08:45:00-05:00';
  }

  d.entries.sort((a,b)=>String(b.eventAt).localeCompare(String(a.eventAt)));
  // Replaying this supplement after a reviewed export must not backdate metadata.
  const updatedAt="2026-10-29T14:00:00-05:00";
  d.meta ||= {};
  if (!d.meta.updatedAt || Date.parse(d.meta.updatedAt) < Date.parse(updatedAt)) {
    d.meta.updatedAt=updatedAt;
  }
})();

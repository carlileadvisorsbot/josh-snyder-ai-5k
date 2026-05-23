const modules = [
  {num:'Module 01', title:'Safe AI fundamentals', body:'Build confidence, tool judgment, and red/yellow/green data boundaries before touching broker-sensitive work.', artifacts:['Personal AI use policy','Safe prompt pattern','ChatGPT vs Copilot map']},
  {num:'Module 02', title:'Broker workflow toolkit', body:'Convert AI from novelty into repeatable producer execution: prospect research, renewal prep, carrier stories, and follow-up.', artifacts:['15-minute prospect checklist','Renewal prep template','Human follow-up emails']},
  {num:'Module 03', title:'Trade vertical intelligence', body:'Learn what AI and tech change inside contractor operations, then translate that into sharper discovery.', artifacts:['10 trade question banks','AI/risk signal map','Red-flag prompts']},
  {num:'Module 04', title:'Client advisory mode', body:'Package AI risk into plain-English client conversations around documentation, QA, vendor review, privacy, and approval trails.', artifacts:['Contractor AI risk memo','AI readiness audit','Objection role-play scripts']},
  {num:'Module 05', title:'Operating system', body:'Finalize the reusable assets and weekly rhythm so Josh can keep compounding after the 30-day sprint.', artifacts:['Prompt library','Broker dashboard concept','Final meeting simulation']}
];

const verticals = [
  {name:'Excavating', signal:'GPS/machine control, earthwork takeoff, utility locating, fleet telematics, before-backfill photo documentation.', ask:'How do you document underground work before it disappears, and who reviews AI/GPS-derived quantities before they become billable scope?'},
  {name:'General Contracting', signal:'Bid leveling, RFIs, submittals, scheduling, safety tracking, document control, contract review support.', ask:'Where does AI touch subcontractor coordination, contract language, or project documentation — and what approval trail exists?'},
  {name:'Electrical', signal:'Plan takeoff, estimating, code research, service dispatch, safety training, low-voltage documentation.', ask:'Who verifies AI-assisted code/spec interpretations and technical assumptions before work is priced or performed?'},
  {name:'Plumbing', signal:'Dispatch, estimating, customer communication, water-loss documentation, field reports, preventive maintenance.', ask:'How are emergency calls, water-damage evidence, and service notes captured so claims or disputes are easier to reconstruct?'},
  {name:'Mechanical / HVAC', signal:'Service scheduling, predictive maintenance, building systems data, estimating, IAQ and maintenance contract documentation.', ask:'Are AI or analytics tools influencing maintenance recommendations, dispatch priority, or client-facing reports?'},
  {name:'Roofing', signal:'Drone/aerial imagery, AI estimating, storm documentation, CRM automation, supplements, photo reports.', ask:'How do you review AI-generated roof measurements, condition findings, and supplement estimates before they go to customers/carriers?'},
  {name:'Restoration / Renovation', signal:'Claims documentation, photo-to-scope workflows, Xactimate-adjacent estimating, moisture mapping, customer updates.', ask:'What human QA process checks AI-generated scopes against IICRC/code requirements, carrier expectations, and photo evidence?'},
  {name:'Architecture / Engineering', signal:'Generative design, BIM/model interrogation, code/spec QA, document review, predictive scheduling/risk.', ask:'How are AI-assisted design/spec/code outputs supervised to protect professional liability and client reliance?'},
  {name:'Paving', signal:'Aerial imagery takeoff, GPS/photo field notes, estimate confidence scores, change orders, QuickBooks/job costing links.', ask:'Where can estimate confidence scores help — and what happens when AI flags a gap or misses site conditions?'},
  {name:'Concrete', signal:'AI takeoff for slabs/walls/footings, plan Q&A, exports to estimating systems, field documentation.', ask:'How do you preserve source plans, assumptions, exclusions, and human approval when AI helps quantify concrete work?'}
];

const weeks = [
  {title:'Week 1 — Warm-Up: AI Fundamentals', days:[
    ['Day 1','What AI is good for / bad for','Separate useful prep workflows from dangerous misuse. Build Josh’s personal “AI can help / AI should not decide” list.'],
    ['Day 2','The safe broker prompting rule','Learn Role + Context + Task + Constraints + Output + Review Standard. Rewrite weak prompts into broker-safe ones.'],
    ['Day 3','ChatGPT vs Microsoft Copilot','Map tasks to the right tool: open-ended thinking vs Microsoft 365 work.'],
    ['Day 4','AI risk hygiene for insurance work','Create a red/yellow/green data policy for client and internal information.'],
    ['Day 5','Construction AI landscape map','Build a one-page map of where AI touches contractor operations and risk.'],
    ['Day 6','First broker workout: meeting prep sprint','Prepare a pre-meeting brief for a roofing, excavating, HVAC, or concrete contractor.']
  ]},
  {title:'Week 2 — Build the Broker Toolkit', days:[
    ['Day 7','Prospect research without overcomplicating it','Create a 15-minute prospect checklist: what they do, how they make money, what can go wrong, what to ask.'],
    ['Day 8','Better discovery questions by trade','Build question banks for excavating, roofing, and mechanical/HVAC.'],
    ['Day 9','Turn notes into client strategy','Convert messy notes into follow-up, CRM summary, action list, and account strategy.'],
    ['Day 10','Renewal prep assistant','Structure renewal conversations around operations, payroll, fleet, claims, safety, contracts, and growth.'],
    ['Day 11','Carrier submission storytelling','Turn verified facts into a clearer underwriter-facing narrative. No invented controls.'],
    ['Day 12','Follow-up emails that sound human','Draft first-meeting, renewal-info, and stewardship follow-up templates.']
  ]},
  {title:'Week 3 — Trade Vertical Intelligence', days:[
    ['Day 13','Excavating & sitework','Build an excavating AI/risk conversation guide around utilities, equipment, documentation, and subs.'],
    ['Day 14','General contractors','Prep for GC conversations about coordination, contracts, RFIs, subs, safety, and documentation trails.'],
    ['Day 15','Electrical contractors','Create technical-trade questions around code, estimating, safety, low voltage, and verification.'],
    ['Day 16','Plumbing & Mechanical/HVAC','Compare water damage, service fleets, IAQ, emergency work, building automation, and maintenance contract risk.'],
    ['Day 17','Roofing, restoration & renovation','Build a storm-response, supplements, photo documentation, and subcontractor-control question set.'],
    ['Day 18','A/E, paving & concrete','Contrast professional liability/design reliance with jobsite/equipment/material/quality risks.']
  ]},
  {title:'Week 4 — Client Advisory Mode', days:[
    ['Day 19','How AI changes contractor risk','Connect AI adoption to E&O, cyber, contracts, safety, documentation, employment, and vendor oversight.'],
    ['Day 20','AI readiness audit for contractors','Build a lightweight audit: tools, data, workflows, approvals, vendors, and insurance implications.'],
    ['Day 21','Contractor AI risk memo','Draft a plain-English advisory Josh can share with clients.'],
    ['Day 22','Borrow the CRE broker playbook','Adapt CRE-style prospecting, market research, underwriting support, decks, CRM, and site-selection workflows.'],
    ['Day 23','Microsoft Copilot day','Use Copilot-style workflows for Outlook, Teams notes, Word proposals, Excel summaries, and PowerPoint outlines.'],
    ['Day 24','Role-play difficult conversations','Practice prospect calls, renewal expectation setting, claim-sensitive conversations, and skeptical client objections.']
  ]},
  {title:'Week 5 — Build the Operating System', days:[
    ['Day 25','Josh’s prompt library','Finalize reusable prompts: account brief, discovery, renewal prep, carrier story, follow-up, advisory memo.'],
    ['Day 26','Broker dashboard concept','Define a simple workflow board: prospects, renewals, follow-ups, trade notes, AI risks, next actions.'],
    ['Day 27','Team-share version','Turn the workflow into a Gallagher-friendly internal pilot: safe, measurable, broker-led.'],
    ['Day 28','Real account simulation','Run a full prep workflow for a hypothetical contractor from website → questions → follow-up.'],
    ['Day 29','Refine with feedback','Audit outputs for accuracy, tone, usefulness, confidentiality, and E&O risk.'],
    ['Day 30','The final client meeting simulation','Walk into a mock contractor meeting with a brief, question bank, risk memo, renewal angle, and follow-up plan.']
  ]}
];


function renderModules(){
  const target = document.getElementById('moduleGrid');
  if(!target) return;
  target.innerHTML = modules.map(m => `
    <article class="module-card">
      <div class="module-num">${m.num}</div>
      <h3>${m.title}</h3>
      <p>${m.body}</p>
      <ul class="artifact-list">${m.artifacts.map(a => `<li>${a}</li>`).join('')}</ul>
    </article>
  `).join('');
}

function renderVerticals(){
  document.getElementById('verticals').innerHTML = verticals.map(v => `
    <article class="vertical-card">
      <h3>${v.name}</h3>
      <p><strong>AI signal:</strong> ${v.signal}</p>
      <p><strong>Josh should ask:</strong> ${v.ask}</p>
    </article>
  `).join('');
}

function renderProgram(active=0){
  const tabs = document.getElementById('weekTabs');
  tabs.innerHTML = weeks.map((w,i)=>`<button class="tab ${i===active?'active':''}" data-week="${i}">${w.title.split(' — ')[0]}</button>`).join('');
  const list = document.getElementById('programList');
  list.innerHTML = `<h3>${weeks[active].title}</h3>` + weeks[active].days.map(d=>`
    <article class="day-card">
      <div class="day-num">${d[0]}</div>
      <div><h4>${d[1]}</h4><p>${d[2]}</p></div>
    </article>
  `).join('');
  tabs.querySelectorAll('button').forEach(btn => btn.addEventListener('click', () => renderProgram(Number(btn.dataset.week))));
}

renderModules();
renderVerticals();
renderProgram();

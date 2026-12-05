/* =====================================================================
   TRIBUTE — CRIMSON HORIZON ON TRIBUTE'S INVESTIGATION FRAMEWORK (docs/CRIMSON_HORIZON_PLAN.md)
   The sequel is played the way Tribute is played: travel to a place, search a clue spot (one search = one day, with Jade's, Devon's and Sally's daily bonuses), finish the spot, advance the mission.
   Built so far: Arc I (the prologue and chapters 1-10) as investigation spots in three new places (the Crimson Tide, the Reef Harbour, Fair Tide), the leviathan fight as a boss spot that uses the
   13-member crew battle (scripts/horizon.js), one mission for the arc, and the first case file of the BLACK PEARL CASE (an Open Questions entry with Confirmed / Theory / Unresolved findings).
   Reading a chapter's comic (Horizon tab) opens its spot; finishing the spot opens the next chapter. The Crimson Tide is reached by the gangway at Dragonvale Harbour (the Ally Network).
   ===================================================================== */
REGIONS.horizon = {n:'Beyond the Horizon', icon:'🌅'};
const HZQ_PLACES = {
  hz_ship:{n:'The Crimson Tide', icon:'⚓', desc:'The great ship with the crimson dragon on her sails: one vessel, one crew, two worlds.'},
  hz_reef:{n:'The Reef Harbour', icon:'🏝️', desc:'A fishing harbour behind a reef, where violet lights pulse under the water before every surge.'},
  fair_tide:{n:'Fair Tide', icon:'🏘️', desc:'The settlement built by people who were once strangers to their own world: the research hall, the harbour and the infirmary.'},
};
Object.assign(HZQ_PLACES, {
  hz_shelf:{n:'The Storm Shelf', icon:'🌊', desc:'Open water north of the reef, where two storm fronts move against the wind along the same line.', from:12},
  hz_tower:{n:'The Watchtower Below', icon:'🗼', desc:'An abandoned tower on the far side of the shelf, and beneath it an air-filled station behind a door carved with the tower\'s symbol.', from:13},
  hz_east_gate:{n:'The East Gate', icon:'🚪', desc:'The fallback channel the crew marked on the chart, now used by ordinary ships.', from:16},
  hz_anchorage:{n:'The Sheltered Anchorage', icon:'⚓', desc:'A quiet anchorage where the crew can lay the record beside the old chart.', from:17},
  hz_mist:{n:'The Mist Straits', icon:'🌫️', desc:'The edge of the mist. The first route lantern is lit and the second is missing.', from:32},
  hz_quay:{n:'The Pilot\'s Quay', icon:'🔔', desc:'A sheltered quay where a local pilot rings a bell from shore to guide ships in.', from:34},
  hz_yard:{n:'The West Gate Yard', icon:'🔧', desc:'The maintenance yard that signs out beacon parts, and the dispatch book that records them.', from:35},
  hz_shoal:{n:'The Exposed Shoal', icon:'🏖️', desc:'Mud and bootprints at low water, with a skiff and a stolen lantern.', from:39},
});
Object.assign(HZQ_PLACES, {
  hz_south_gate:{n:'The South Gate · Deep Channel', icon:'🌊', desc:'Deep water south of the gates, where a mooring rope runs taut into the sea at Berth B-12.', from:48},
  hz_rescue_berth:{n:'The Berth Behind the Rock', icon:'🪨', desc:'An old rescue dock hidden behind a cliff, with a storage loft, a haulage lift and a locked bunkroom.', from:52},
  hz_control_room:{n:'The Gate Control Room', icon:'🎛️', desc:'Where the Channel Keeper works the public gate and the hidden passage, and where the dispatch records are kept.', from:59},
  hz_island_harbour:{n:'The Island Harbour', icon:'🏝️', desc:'A busy harbour beyond the Central Gate, where small trading boats sail out at first light.', from:65},
  hz_outer_island:{n:'The Outer Island', icon:'🏖️', desc:'An island behind a shallow reef: the skipper\'s usual landing is too shallow for the Crimson Tide.', from:70},
  hz_ridge_market:{n:'The Ridge Market', icon:'⛰️', desc:'A market at the top of the road over the ridge, looking down on a sheltered channel.', from:72},
  hz_neighbour_island:{n:'The Neighbouring Island', icon:'🏝️', desc:'The island across the sheltered channel: a busy deepwater quay, and a public landing that lost its gangway.', from:75},
  hz_boat_yard:{n:'The Boatbuilder\'s Yard', icon:'🪚', desc:'A yard across the bay with a replacement gangway too long for any workboat.', from:77},
  hz_headland_port:{n:'The Headland Port', icon:'⚓', desc:'The port beyond the headland, reached from the public landing the crew helped reopen.', from:84},
  hz_market_steps:{n:'The Market on the Steps', icon:'🪜', desc:'A market built up a flight of steps: sailcloth below, dried fruit and garden produce above.', from:85},
});
Object.assign(HZQ_PLACES, {
  hz_river_mouth:{n:'The River Mouth', icon:'🏞️', desc:'Where a river reaches the sea: an anchorage the Crimson Tide can reach, and a barge that carries sailcloth upriver.', from:94},
  hz_ropeworks:{n:'The Ropeworks Town', icon:'🧶', desc:'A town built around a long ropewalk, with coils thick enough for the ship\'s moorings.', from:95},
});
Object.assign(HZQ_PLACES, {
  hz_timber_yard:{n:'The Timber Yard', icon:'🪵', desc:'Terraces of seasoned timber above the quay, every plank stamped with the yard and the year it was cut.', from:105},
  hz_griffin_harbour:{n:'The Griffin Harbour', icon:'🦅', desc:'A harbour under a nesting cliff, with a second channel running behind a reef.', from:114},
  hz_nesting_cliff:{n:'Below the Nesting Cliff', icon:'🪨', desc:'The rocks below the griffin\'s nest, where a fishing boat ran aground.', from:116},
  hz_far_shore:{n:'The Far Shore Port', icon:'🏞️', desc:'A broad estuary with houses on both banks, trading salt, glazed crockery and woven reed mats.', from:124},
  hz_ferry_landing:{n:'The Ferry Landing', icon:'⛴️', desc:'The ferry landing between the two banks, where the sailings are posted beside the traders\' notices.', from:125},
  hz_salt_harbour:{n:'The Salt Coast Harbour', icon:'🔔', desc:'A harbour built around old stone sea walls, where a bell rings as the ships tie up.', from:133},
  hz_watchtower:{n:'The Tower Across the Bay', icon:'🏮', desc:'An old watchtower at the end of a causeway that the sea took years ago.', from:135},
});
Object.keys(HZQ_PLACES).forEach(k => { const p = HZQ_PLACES[k]; LOCATIONS[k] = {n:p.n, region:'horizon', kind:'story', icon:p.icon, unlock:p.from ? {ch:990, flag:'hz_read_'+p.from} : {ch:990}, desc:p.desc, spots:[]}; LOC_ORDER.push(k); });
ROUTES.push(
  {a:'dragon_harbour', b:'hz_ship', mode:'carriage', n:'The Crimson Tide\'s Gangway', days:0, fare:0, risk:0, pool:[]},
  {a:'hz_ship', b:'hz_reef', mode:'carriage', n:'Into the Reef Channel', days:1, fare:0, risk:0, pool:[]},
  {a:'hz_ship', b:'fair_tide', mode:'carriage', n:'The Horizon Engine to Fair Tide', days:1, fare:0, risk:0, pool:[]},
  {a:'hz_reef', b:'fair_tide', mode:'carriage', n:'The Tide Road', days:1, fare:0, risk:0, pool:[]},
  // the ship takes the crew anywhere it has charted; ashore at the mist is on foot
  {a:'hz_ship', b:'hz_shelf', mode:'carriage', n:'Across the Storm Shelf', days:1, fare:0, risk:0, pool:[]},
  {a:'hz_ship', b:'hz_tower', mode:'carriage', n:'To the Watchtower', days:1, fare:0, risk:0, pool:[]},
  {a:'hz_ship', b:'hz_east_gate', mode:'carriage', n:'East by Lantern', days:1, fare:0, risk:0, pool:[]},
  {a:'hz_ship', b:'hz_anchorage', mode:'carriage', n:'To the Anchorage', days:1, fare:0, risk:0, pool:[]},
  {a:'hz_ship', b:'hz_mist', mode:'carriage', n:'Into the Mist Straits', days:1, fare:0, risk:0, pool:[]},
  {a:'hz_mist', b:'hz_quay', mode:'carriage', n:'Along the Shore', days:0, fare:0, risk:0, pool:[]},
  {a:'hz_quay', b:'hz_yard', mode:'carriage', n:'To the Maintenance Yard', days:0, fare:0, risk:0, pool:[]},
  {a:'hz_quay', b:'hz_shoal', mode:'carriage', n:'Out onto the Shoal', days:0, fare:0, risk:0, pool:[]});

// Arcs IV (end) to IX: the ship takes the crew to each charted place; the rest are short walks ashore
ROUTES.push(
  {a:'hz_ship', b:'hz_south_gate', mode:'carriage', n:'South to the Deep Channel', days:1, fare:0, risk:0, pool:[]},
  {a:'hz_south_gate', b:'hz_rescue_berth', mode:'carriage', n:'Through the Gap in the Cliff', days:0, fare:0, risk:0, pool:[]},
  {a:'hz_rescue_berth', b:'hz_control_room', mode:'carriage', n:'Up the Upper Passage', days:0, fare:0, risk:0, pool:[]},
  {a:'hz_ship', b:'hz_island_harbour', mode:'carriage', n:'Through the Central Gate', days:1, fare:0, risk:0, pool:[]},
  {a:'hz_ship', b:'hz_outer_island', mode:'carriage', n:'Round the Outer Reef', days:1, fare:0, risk:0, pool:[]},
  {a:'hz_outer_island', b:'hz_ridge_market', mode:'carriage', n:'The Road Over the Ridge', days:0, fare:0, risk:0, pool:[]},
  {a:'hz_ship', b:'hz_neighbour_island', mode:'carriage', n:'Across the Sheltered Channel', days:1, fare:0, risk:0, pool:[]},
  {a:'hz_neighbour_island', b:'hz_boat_yard', mode:'carriage', n:'Across the Bay', days:0, fare:0, risk:0, pool:[]},
  {a:'hz_ship', b:'hz_headland_port', mode:'carriage', n:'Beyond the Headland', days:1, fare:0, risk:0, pool:[]},
  {a:'hz_headland_port', b:'hz_market_steps', mode:'carriage', n:'Up the Market Steps', days:0, fare:0, risk:0, pool:[]});

ROUTES.push(
  {a:'hz_ship', b:'hz_river_mouth', mode:'carriage', n:'Up to the River Mouth', days:1, fare:0, risk:0, pool:[]},
  {a:'hz_river_mouth', b:'hz_ropeworks', mode:'carriage', n:'Upriver by Barge', days:0, fare:0, risk:0, pool:[]});

ROUTES.push(
  {a:'hz_ship', b:'hz_timber_yard', mode:'carriage', n:'To the Timber Yard', days:1, fare:0, risk:0, pool:[]},
  {a:'hz_headland_port', b:'hz_timber_yard', mode:'carriage', n:'Up the Timber Steps', days:0, fare:0, risk:0, pool:[]},
  {a:'hz_ship', b:'hz_griffin_harbour', mode:'carriage', n:'Beyond the Next Headland', days:1, fare:0, risk:0, pool:[]},
  {a:'hz_griffin_harbour', b:'hz_nesting_cliff', mode:'carriage', n:'Round the Reef', days:0, fare:0, risk:0, pool:[]},
  {a:'hz_ship', b:'hz_far_shore', mode:'carriage', n:'Across to the Far Shore', days:1, fare:0, risk:0, pool:[]},
  {a:'hz_far_shore', b:'hz_ferry_landing', mode:'carriage', n:'Along the Bank', days:0, fare:0, risk:0, pool:[]},
  {a:'hz_ship', b:'hz_salt_harbour', mode:'carriage', n:'Along the Salt Coast', days:1, fare:0, risk:0, pool:[]},
  {a:'hz_salt_harbour', b:'hz_watchtower', mode:'carriage', n:'Across the Bay', days:0, fare:0, risk:0, pool:[]});

/* chapters 0-10: the place, the icon and (for 0-4, written from the drawn pages) the clues. Chapters 5-10 take their clues from the Crimson Tide outline's summaries. */
const HZQ_ARC1 = {
  0:{at:'hz_ship', icon:'🌅', clues:['A new horizon rises for the Crimson Tide. San and Jade stand at the rail at sunset.','"We\'ve closed one chapter... but the world is far from finished with us." "This is not an ending. It\'s a chance to explore what still lies beyond our maps, together."','The Black Pearl remains within their guardianship, its true origins and deeper purpose still a mystery waiting to be unravelled.','"Then let\'s go. A wider world awaits, and this time, we sail it as one."']},
  1:{at:'hz_ship', icon:'🌩️', clues:['A violent storm of a different kind welcomes the Crimson Tide\'s new voyage. Their first battle comes sooner than expected: fierce, chaotic and relentless.','San: "We\'ve handled worse. Just adjust your pace, keep your focus, and let your team cover the heavier work." Jade: "It\'s different this time, with more of us expecting... but it also feels right."','Veyren pregnancy, key notes: a much longer gestation, measured in years, not months. Expectant members can stay active with role adjustments (long range, strategy, support); the crew will pace missions and share the heavier duties.','As the battle eases, news surfaces one by one: Sera is expecting, Fen is expecting, Evelyne is expecting, Mirelle likely too, Jenika for now does not appear to be. San: "Well... at least this solves Sera\'s problem for now."']},
  2:{at:'hz_ship', icon:'🐉', clues:['What first seemed a violent storm reveals itself as something far worse: a colossal sea-born predator, awakened by a power unknown.','San steadies the formation and keeps it distracted from a distance. Jade, tactical ranged with the Crimson Repeater, marks the weak points. Sally, precision support with the Veilstring Bow, disrupts its strikes and keeps it from regenerating.','The crew combines magic, strategy and ranged precision, wearing the beast down with a coordinated assault.','At last the beast falls, leaving strange residue behind: proof the threats ahead will be unlike any they have faced. Jade: "We\'ll need more than brute force from here on."']},
  3:{at:'hz_ship', icon:'🔦', clues:['Dawn breaks over calm water. The crew replaces damaged rigging and checks the hull after the storm\'s brutal battle.','A violet streak glows just above the waterline, where the leviathan went down. It fades, then lights again. Joel logs the timing: once there are three clear readings it will be sent to Fair Tide.','Sally spots a fishing boat ahead with a torn sail, rowing hard toward the ship.','The fisherman: "That light. We saw it at the harbor mouth. Can you help us get home?"']},
  4:{at:'hz_reef', icon:'🏮', clues:['Jade promises to get the fishers home. The fisherman guides from the bow: keep the lights to port, there is a shelf just under the foam.','The channel lights go dark before every surge: that is how the harbor knows to clear the channel. About a watch has passed between surges so far.','Two boats are still out. Sky tends a fisher whose brother\'s boat is one of them.','Devon works over a chart with the harbor pilot. Jade: "When they come in sight, light that lantern. We\'ll be ready."']},
};
const HZQ_AT = {5:'hz_ship', 6:'hz_reef', 7:'fair_tide', 8:'hz_reef', 9:'hz_reef', 10:'hz_reef',
  11:'hz_reef', 12:'hz_shelf', 13:'hz_tower', 14:'fair_tide', 15:'hz_shelf', 16:'hz_east_gate', 17:'hz_anchorage', 18:'hz_shelf',
  19:'hz_shelf', 20:'hz_ship', 21:'hz_tower', 22:'fair_tide', 23:'fair_tide', 24:'hz_ship', 25:'hz_ship', 26:'hz_ship', 27:'hz_east_gate', 28:'hz_tower', 29:'hz_tower', 30:'hz_ship', 31:'fair_tide', 32:'hz_mist',
  33:'hz_mist', 34:'hz_quay', 35:'hz_yard', 36:'hz_yard', 37:'hz_ship', 38:'fair_tide', 39:'hz_shoal', 40:'hz_shoal', 41:'hz_mist'};
const HZQ_ICON = {5:'🥣', 6:'🌊', 7:'🪟', 8:'🪢', 9:'⚓', 10:'🧭', 11:'🌅', 12:'🌪️', 13:'🗼', 14:'📡', 15:'🔔', 16:'🏮', 17:'🗺️', 18:'🪝', 19:'🪨', 20:'🤿', 21:'🚪', 22:'🍵', 23:'📜', 24:'🔔', 25:'📓', 26:'🌀', 27:'🚢', 28:'🔧', 29:'🤫', 30:'🍽️', 31:'🔎', 32:'🌫️',
  33:'💡', 34:'🔔', 35:'🔧', 36:'📋', 37:'🍲', 38:'🎼', 39:'🏖️', 40:'💰', 41:'🚢'};
Object.assign(HZQ_AT, {42:'hz_mist', 43:'hz_shoal', 44:'hz_quay', 45:'hz_quay', 46:'fair_tide', 47:'hz_quay', 48:'hz_south_gate',
  49:'hz_south_gate', 50:'fair_tide', 51:'hz_south_gate', 52:'hz_rescue_berth', 53:'hz_rescue_berth', 54:'hz_rescue_berth', 55:'hz_rescue_berth', 56:'hz_ship', 57:'hz_rescue_berth', 58:'hz_rescue_berth', 59:'hz_control_room', 60:'hz_control_room', 61:'hz_south_gate', 62:'fair_tide', 63:'hz_south_gate', 64:'hz_ship',
  65:'hz_island_harbour', 66:'hz_island_harbour', 67:'hz_island_harbour', 68:'hz_ship', 69:'hz_ship',
  70:'hz_outer_island', 71:'hz_outer_island', 72:'hz_ridge_market', 73:'hz_ship', 74:'hz_island_harbour',
  75:'hz_neighbour_island', 76:'hz_neighbour_island', 77:'hz_boat_yard', 78:'hz_neighbour_island', 79:'hz_ship', 80:'fair_tide', 81:'fair_tide', 82:'fair_tide',
  83:'fair_tide', 84:'hz_headland_port', 85:'hz_market_steps', 86:'hz_headland_port', 87:'hz_headland_port', 88:'hz_market_steps', 89:'fair_tide', 90:'fair_tide'});
Object.assign(HZQ_ICON, {42:'🌫️', 43:'🛶', 44:'🏮', 45:'📒', 46:'📦', 47:'🔔', 48:'🪢', 49:'⚓', 50:'🔖', 51:'🌊', 52:'🪨', 53:'🧑‍✈️', 54:'🗝️', 55:'🗺️', 56:'📋', 57:'🔑', 58:'🚤', 59:'🎛️', 60:'🚪', 61:'🚢', 62:'📕', 63:'🏠', 64:'🧭',
  65:'⛩️', 66:'🪑', 67:'🛟', 68:'📖', 69:'📅', 70:'🏝️', 71:'🗓️', 72:'⛰️', 73:'✍️', 74:'🧭', 75:'🏖️', 76:'🐟', 77:'🪚', 78:'🌉', 79:'🛏️', 80:'🍽️', 81:'🔮', 82:'🗺️',
  83:'🧳', 84:'🧵', 85:'🪜', 86:'💨', 87:'✉️', 88:'🧺', 89:'🔬', 90:'🍇'});
Object.assign(HZQ_AT, {91:'fair_tide', 92:'hz_market_steps', 93:'hz_headland_port', 94:'hz_river_mouth', 95:'hz_ropeworks', 96:'hz_ropeworks', 97:'hz_river_mouth', 98:'fair_tide', 99:'fair_tide', 100:'fair_tide'});
Object.assign(HZQ_ICON, {91:'🗓️', 92:'🍵', 93:'⛵', 94:'🛶', 95:'🧶', 96:'🌧️', 97:'📦', 98:'📝', 99:'🥞', 100:'🗺️'});
Object.assign(HZQ_AT, {101:'fair_tide', 102:'fair_tide', 103:'fair_tide', 104:'fair_tide', 105:'hz_timber_yard', 106:'hz_timber_yard', 107:'hz_timber_yard', 108:'fair_tide', 109:'fair_tide', 110:'fair_tide', 111:'fair_tide', 112:'fair_tide',
  113:'hz_timber_yard', 114:'hz_griffin_harbour', 115:'hz_griffin_harbour', 116:'hz_nesting_cliff', 117:'hz_nesting_cliff', 118:'hz_griffin_harbour', 119:'hz_griffin_harbour', 120:'fair_tide', 121:'fair_tide', 122:'fair_tide',
  123:'fair_tide', 124:'hz_far_shore', 125:'hz_ferry_landing', 126:'hz_ferry_landing', 127:'hz_far_shore', 128:'hz_far_shore', 129:'fair_tide', 130:'fair_tide', 131:'fair_tide', 132:'fair_tide',
  133:'hz_salt_harbour', 134:'hz_salt_harbour', 135:'hz_watchtower', 136:'hz_salt_harbour', 137:'hz_watchtower', 138:'hz_watchtower', 139:'hz_watchtower', 140:'hz_watchtower', 141:'hz_salt_harbour', 142:'hz_salt_harbour', 143:'fair_tide', 144:'hz_salt_harbour'});
Object.assign(HZQ_ICON, {101:'🧱', 102:'🌷', 103:'⚙️', 104:'🛏️', 105:'🪵', 106:'🏗️', 107:'🌅', 108:'🛍️', 109:'🌿', 110:'📋', 111:'🏗️', 112:'📮',
  113:'🧵', 114:'🦅', 115:'⚓', 116:'🔭', 117:'🚤', 118:'📏', 119:'🐟', 120:'🖍️', 121:'📜', 122:'🗺️', 123:'🗺️', 124:'🏞️', 125:'⛴️', 126:'🪑', 127:'🍵', 128:'📌',
  129:'🩺', 130:'🥐', 131:'📝', 132:'🥣', 133:'🔔', 134:'🌊', 135:'🛶', 136:'🌘', 137:'🏮', 138:'🪜', 139:'💡', 140:'🧍', 141:'🙏', 142:'☕', 143:'🖼️', 144:'🌆'});
function hzqClues(n){
  if(HZQ_ARC1[n]) return HZQ_ARC1[n].clues;
  const sents = (HZ_CHAPTERS[n].s || '').split(/(?<=[.!?])\s+/).filter(Boolean), out = [];
  for(let i = 0; i < sents.length; i += 1) out.push(sents[i]);
  while(out.length > 4){ const a = out.pop(); out[out.length-1] += ' '+a; }
  return out.length ? out : [HZ_CHAPTERS[n].t];
}
for(let n = 0; n <= HZ_LAST_BUILT; n++){
  const cl = hzqClues(n), at = HZQ_ARC1[n] ? HZQ_ARC1[n].at : HZQ_AT[n], ic = HZQ_ARC1[n] ? HZQ_ARC1[n].icon : HZQ_ICON[n];
  LOCATIONS[at].spots.push({id:'hzq'+n, kind:'investigate', n:(n === 0 ? 'Prologue: ' : n+'. ')+HZ_CHAPTERS[n].t, icon:ic, ch:990, need:cl.length, ambush:[], lo:100, roles:['jade','san'], desc:'Chapter '+(n === 0 ? '0 (the prologue)' : n)+' of Crimson Horizon, Arc '+HZ_CHAPTERS[n].arc+'.',
    clues:cl, rw:{xp:400000+n*30000, gold:90000+n*6000}, needFlag:'hz_read_'+n, lockMsg:'🔒 Read this chapter in the Horizon tab first'});
}
// the first fight of the sequel: the leviathan (chapter 2), a boss spot that uses the 13-member crew battle
LOCATIONS.hz_ship.spots.push({id:'hzq_leviathan', kind:'hzboss', n:'The Stormborn Leviathan', icon:'🐉', ch:990, desc:'The colossal sea-born predator of chapter 2. The whole crew fights.', hzKey:'leviathan', needFlag:'inv_hzq2', lockMsg:'🔒 Finish the chapter 2 investigation first'});
// more crew fights: the storm fronts (chapter 16) and the skiff crew (chapter 40)
LOCATIONS.hz_east_gate.spots.push({id:'hzq_storm_fronts', kind:'hzboss', n:'The Closing Storm Fronts', icon:'🌪️', ch:990, desc:'The fronts close across the northern passage: the East Gate is the only way through. The whole crew fights.', hzKey:'storm_fronts', needFlag:'inv_hzq16', lockMsg:'🔒 Finish the chapter 16 investigation first'});
LOCATIONS.hz_shoal.spots.push({id:'hzq_skiff_crew', kind:'hzboss', n:'The Skiff Crew', icon:'🛶', ch:990, desc:'The crew that strips grounded ships and sells the cargo. The whole crew fights.', hzKey:'skiff_crew', needFlag:'inv_hzq40', lockMsg:'🔒 Finish the chapter 40 investigation first'});
LOCATIONS.hz_control_room.spots.push({id:'hzq_channel_keeper', kind:'hzboss', n:'The Channel Keeper', icon:'🎛️', ch:990, desc:'The Keeper retreats to the control room, orders the records destroyed and tries to flood the stairs. The whole crew fights.', hzKey:'channel_keeper', needFlag:'inv_hzq59', lockMsg:'🔒 Finish the chapter 59 investigation first'});
LOCATIONS.hz_watchtower.spots.push({id:'hzq_drowned_ferryman', kind:'hzboss', n:'The Drowned Ferryman', icon:'🏮', ch:990, desc:'The revenant on the vanished causeway lashes out when Joel turns toward the boat. Hold him back until the passenger is safe. The whole crew fights.', hzKey:'drowned_ferryman', needFlag:'inv_hzq138', lockMsg:'🔒 Finish the chapter 138 investigation first'});
const HZQ_ARCS = [
  {id:'m_hz_arc2', after:'m_hz_arc1', title:'Crimson Horizon, Arc II: Storm Shelf', from:11, to:18, fights:{16:['Fight the closing storm fronts','hz_won_storm_fronts']}, rw:{xp:9000000, gold:1800000, rep:4400}, subj:'Storm Shelf', body:'Something beneath the Shelf has been waiting to be found. Take the Crimson Tide north. — Jade'},
  {id:'m_hz_arc3', after:'m_hz_arc2', title:'Crimson Horizon, Arc III: Beneath the Storm Shelf', from:19, to:32, fights:{}, rw:{xp:14000000, gold:2800000, rep:5600}, subj:'Beneath the Storm Shelf', body:'The signal was never random. Someone kept it active. Follow the line down. — Jade'},
  {id:'m_hz_arc4', after:'m_hz_arc3', title:'Crimson Horizon, Arc IV: The Mist Straits', from:33, to:41, fights:{40:['Face the skiff crew','hz_won_skiff_crew']}, rw:{xp:12000000, gold:2400000, rep:5000}, subj:'The Mist Straits', body:'A light is moving against the current, and two ships have gone aground. Find who is selling the lights. — Jade'},
  {id:'m_hz_arc4b', after:'m_hz_arc4', title:'Crimson Horizon, Arc IV (part two): The Last Crate South', from:42, to:48, fights:{}, rw:{xp:9000000, gold:1800000, rep:4200}, subj:'The Last Crate South', body:'The convoy is safe, the lantern is lit and one crate is still waiting. Follow the delivery instructions south. — Jade'},
  {id:'m_hz_arc5', after:'m_hz_arc4b', title:'Crimson Horizon, Arc V: The Deep Channel', from:49, to:64, fights:{59:['Take the control room from the Channel Keeper','hz_won_channel_keeper']}, rw:{xp:18000000, gold:3600000, rep:6400}, subj:'The Deep Channel', body:'Pilots are being held behind a rock, and someone wants the missing coupling. Bring them home. — Jade'},
  {id:'m_hz_arc6', after:'m_hz_arc5', title:'Crimson Horizon, Arc VI: A Place to Come Home To', from:65, to:69, fights:{}, rw:{xp:6000000, gold:1200000, rep:3000}, subj:'A Place to Come Home To', body:'Beyond the Central Gate there is a busy harbour and, for once, no one in trouble. Go ashore. — Jade'},
  {id:'m_hz_arc7', after:'m_hz_arc6', title:'Crimson Horizon, Arc VII: The Outer Island Run', from:70, to:74, fights:{}, rw:{xp:6000000, gold:1200000, rep:3000}, subj:'The Outer Island Run', body:'A skipper needs her cargo landed and the reef is shallow. The Crimson Tide can help. — Jade'},
  {id:'m_hz_arc8', after:'m_hz_arc7', title:'Crimson Horizon, Arc VIII: A Harbor for Everyone', from:75, to:82, fights:{}, rw:{xp:9000000, gold:1800000, rep:4000}, subj:'A Harbor for Everyone', body:'The neighbouring island lost its public landing. We have tackle and a good tide. — Jade'},
  {id:'m_hz_arc9', after:'m_hz_arc8', title:'Crimson Horizon, Arc IX: The Far Side of the Headland', from:83, to:90, fights:{}, rw:{xp:9000000, gold:1800000, rep:4000}, subj:'The Far Side of the Headland', body:'A trader knows a port beyond the headland. Aisyah is already packing. — Jade'},
  {id:'m_hz_arc10', after:'m_hz_arc9', title:'Crimson Horizon, Arc X: Where the River Meets the Sea', from:91, to:100, fights:{}, rw:{xp:10000000, gold:2000000, rep:4400}, subj:'Where the River Meets the Sea', body:'A barge captain buys our sailcloth and knows a town of ropemakers upriver. Aisyah has already packed. — Jade'},
  {id:'m_hz_arc11', after:'m_hz_arc10', title:'Crimson Horizon, Arc XI: A Place Between Voyages', from:101, to:112, fights:{}, rw:{xp:11000000, gold:2200000, rep:4600}, subj:'A Place Between Voyages', body:'The hoist needs a spindle and a new housing, and Fair Tide has become somewhere to come back to. — Jade'},
  {id:'m_hz_arc12', after:'m_hz_arc11', title:'Crimson Horizon, Arc XII: The High-Tide Passage', from:113, to:122, fights:{}, rw:{xp:10000000, gold:2000000, rep:4400}, subj:'The High-Tide Passage', body:'A harbour under a griffin\'s nest, and a reef passage no ship has sounded. Joel wants to look. — Jade'},
  {id:'m_hz_arc13', after:'m_hz_arc12', title:'Crimson Horizon, Arc XIII: The Far Shore', from:123, to:132, fights:{}, rw:{xp:10000000, gold:2000000, rep:4400}, subj:'The Far Shore', body:'A trader returns our chart and offers to show us home port across the water. — Jade'},
  {id:'m_hz_arc14', after:'m_hz_arc13', title:'Crimson Horizon, Arc XIV: The Bell at Dusk', from:133, to:144, fights:{138:['Hold back the Drowned Ferryman','hz_won_drowned_ferryman']}, rw:{xp:12000000, gold:2400000, rep:5000}, subj:'The Bell at Dusk', body:'A bell rings at dusk over a causeway that is no longer there. Someone is still waiting for a passenger. — Jade'},
];
HZQ_ARCS.forEach(a => { const steps = []; for(let n = a.from; n <= a.to; n++){ steps.push({label:HZ_CHAPTERS[n].t, spot:'hzq'+n}); if(a.fights[n]) steps.push({label:a.fights[n][0], flag:a.fights[n][1]}); }
  MISSIONS.push({id:a.id, needCh:990, after:a.after, title:a.title, obj:{type:'steps', steps}, rw:a.rw, subj:a.subj, body:a.body}); });
MISSIONS.push({id:'m_hz_arc1', needCh:990, title:'Crimson Horizon, Arc I: A New Voyage', obj:{type:'steps', steps:[
  {label:'Prologue: a new horizon', spot:'hzq0'}, {label:'The first storm', spot:'hzq1'}, {label:'The Storm\'s True Form', spot:'hzq2'}, {label:'Fight the Stormborn Leviathan', flag:'hz_won_leviathan'},
  {label:'What the storm left behind', spot:'hzq3'}, {label:'The channel through the reef', spot:'hzq4'}, {label:'Between watches', spot:'hzq5'}, {label:'Under the channel', spot:'hzq6'},
  {label:'The narrow window', spot:'hzq7'}, {label:'Hold the passage', spot:'hzq8'}, {label:'One crew at the helm', spot:'hzq9'}, {label:'The next bearing', spot:'hzq10'}]},
  rw:{xp:6000000, gold:1200000, rep:3600}, subj:'A new voyage', body:'One crew. Two worlds. A wider horizon. Sail from Dragonvale Harbour: the Crimson Tide is waiting at the gangway. — Jade'});

/* ---- The Black Pearl case (an Open Questions entry): five case files; the first is open. Findings are Confirmed (verified), Theory (a reading the evidence supports) or Unresolved (still unanswered). ---- */
LOCATIONS.fair_tide.spots.push({id:'bp_records', kind:'investigate', n:'Black Pearl Case, File 1: Ancient Records', icon:'📜', ch:990, need:4, ambush:[], lo:100, roles:['devon','jade'],
  desc:'Where the Pearl was found, and what the oldest records say of it. The case stays open: it has no ending.',
  clues:['The research hall keeps the joint team\'s findings: the Black Pearl is ancient, older than Dragonvale\'s current dynasty and the known eras of Lunareth.','Every record agrees on its nature: restoration and preservation, the renewal and continued stability of life, land and systems.','A parchment called The Core Keeper names the Pearl, but a piece is missing exactly where an owner would be named.','No archive in Tribute, Dragonvale or Fair Tide names who first held it: only traces. The next file will have to look elsewhere.'], rw:{xp:900000, gold:200000}});
LOCATIONS.fair_tide.spots.push({id:'bp_account', kind:'investigate', n:'Black Pearl Case, File 2: Devon\'s Account', icon:'🗂️', ch:990, need:4, ambush:[], lo:100, roles:['devon','jade'], needFlag:'hz_read_81', lockMsg:'🔒 Read chapter 81 (What Devon Entrusted) in the Horizon tab first',
  desc:'The first Black Pearl briefing: Devon\'s account set against Dragonvale\'s records. The case stays open.',
  clues:['Erynn presents Devon\'s account in order, from the first custody he can name to the last. Where the written record ends, he lays a hand flat on the page: after that line there is only what Devon remembers, and Devon told him so himself.','Fen sets the Dragonvale records and charts beside it. Some references hold up against the records; some cannot be confirmed either way. She has marked both.','San reads the two lists side by side: a handful of things that match, and a gap.','The study begins with observation only: the Pearl stays in its case, nothing is touched, nothing goes near the Horizon Engine. Every finding is copied for Devon, who handed over the Pearl and should be able to follow the work.'], rw:{xp:1200000, gold:260000}});
LOCATIONS.fair_tide.spots.push({id:'bp_baseline', kind:'investigate', n:'Black Pearl Case, File 3: The First Observations', icon:'🔬', ch:990, need:4, ambush:[], lo:100, roles:['devon','jade'], needFlag:'hz_read_89', lockMsg:'🔒 Read chapter 89 (The First Observations) in the Horizon tab first',
  desc:'Technical observation and divination, kept apart so neither can colour the other. The case stays open.',
  clues:['Renn records the conditions around the Pearl: the time, the tide, the temperature, each instrument and what it reads. When something does not change he writes that down too, because a baseline is mostly things that do not change.','Behind a partition of folded cloth, Mimi keeps a separate account of what she perceives, with how sure she is of each line. Some lines she crosses out; some she underlines. Neither looks at the other\'s page: Adrian made that a rule.','Adrian sets the two accounts side by side. Where they agree it is noted; where they do not, both versions stay on the page. Mimi circles one line twice and does not say why.','Nothing in either account says what the Pearl is, what it will do, or where it will end up. Those questions stay open. Renn copies both accounts for Devon.'], rw:{xp:1500000, gold:320000}});
LOCATIONS.fair_tide.spots.push({id:'bp_annotated', kind:'investigate', n:'Black Pearl Case, File 6: A Copy for Devon', icon:'📝', ch:990, need:4, ambush:[], lo:100, roles:['devon','jade'], needFlag:'hz_read_98', lockMsg:'🔒 Read chapter 98 (A Copy for Devon) in the Horizon tab first',
  desc:'Devon reads the first observation report and annotates it for the archive. The first example of how custody works. The case stays open.',
  clues:['Devon reads Renn and Mimi\'s first observation report twice: quickly the first time, slowly the second, with a finger under the line. "This is careful work. More careful than I expected."','He taps a paragraph. The readings agree with his account, but his account rests on what he was told and what he remembers. Where he said the Pearl has always been quiet at this season, that is a memory, not a record. He wants it marked.','He offers to annotate the report himself for the archive: what he remembers, what he was told, and what he only assumed. If the team has questions later, he will answer them.','San and Joel agree: his notes are kept with the study, filed with the report, and the team can ask him whenever a new question comes up. The Pearl stays in their custody, in its case at Fair Tide.'], rw:{xp:1800000, gold:380000}});
LOCATIONS.fair_tide.spots.push({id:'bp_network', kind:'investigate', n:'Black Pearl Case, File 4: What Held Without It', icon:'🌿', ch:990, need:4, ambush:[], lo:100, roles:['devon','jade'], needFlag:'hz_read_109', lockMsg:'🔒 Read chapter 109 (What Held Without It) in the Horizon tab first',
  desc:'Fen\'s latest records from Lunareth beside the readings taken before the Pearl left. The case stays open.',
  clues:['Fen lays out the latest records from Lunareth, restoration sites reporting in one by one, beside the readings taken before the Pearl left, copied in careful columns.','Adrian walks San and Joel through the comparison, site by site, with a pencil he does not let anyone borrow. "The pattern is the same. The sites are still maintaining what they\'ve already restored. Even with the Pearl here."','Joel: "So the restoration doesn\'t need it. Not what\'s already been done." Adrian: "What\'s already been done. We say nothing about what comes next."','Devon taps three entries. He saw those places restored himself, and can say what they looked like before and after, and what the people said. Fen writes it down, slowly, in two hands.'], rw:{xp:1800000, gold:380000}});
LOCATIONS.fair_tide.spots.push({id:'bp_authorise', kind:'investigate', n:'Black Pearl Case: What We Authorise', icon:'📋', ch:990, need:4, ambush:[], lo:100, roles:['devon','jade'], needFlag:'hz_read_110', lockMsg:'🔒 Read chapter 110 (What We Authorise) in the Horizon tab first',
  desc:'Whether the next test should involve the Horizon Engine, and what Mimi meant by the line she circled twice. The case stays open.',
  clues:['The team asks whether the next test should involve the Horizon Engine. San says to continue observation, for as long as it is useful.','Joel wants it in writing before anything connects to the Horizon Engine: a test proposal saying what is connected, what is measured and what stops it. Renn will write it. The decision goes into the log, and a copy goes to Devon.','Mimi explains the line she circled twice in the first observations: she felt the same impression on two separate readings, a day apart, and marked it both times. She wants it compared with Renn\'s log.','"Do we know what it was?" "No. That is why I circled it." Renn is already turning pages. The cause is still open.'], rw:{xp:1800000, gold:380000}});
LOCATIONS.fair_tide.spots.push({id:'bp_copies', kind:'investigate', n:'Black Pearl Case, File 5: Two Copies, One Record', icon:'📜', ch:990, need:4, ambush:[], lo:100, roles:['devon','jade'], needFlag:'hz_read_121', lockMsg:'🔒 Read chapter 121 (Two Copies, One Record) in the Horizon tab first',
  desc:'Two copies of the Core Keeper, the record with a gap where an owner would be named. The case stays open.',
  clues:['Two parchment copies of the Core Keeper lie side by side under their own lamps. Fen has copied each out line for line, Renn has measured the margins, Erynn has catalogued the hands. Eve has joined at the team\'s request.','Adrian puts a finger under a line in each copy: the scribe has taken one word for another, the same unusual word, the same mistake in both. "Two scribes don\'t miss it the same way by chance."','Eve follows the margin of the second copy. A line is missing, and the sense jumps. The gap is in both, in the same place, with the same break around it. "Not two records," Erynn says. "One record, copied twice."','The trail ends one copy short of the original. The team cannot say who owned it, only that nobody who copied it had the whole of it either. Adrian\'s initials go beside the error and Eve\'s beside the missing line. "It isn\'t an answer. But it is one wrong answer fewer."'], rw:{xp:2200000, gold:450000}});
THREADS.push({id:'blackpearl', icon:'🔮', q:'Who first held the Black Pearl, and what is it for?', cat:'The Black Pearl case', opens:() => !!G.flags.tribute_complete || G.ch >= 946,
  part:[['inv_bp_records','File 1, Ancient Records: older than Dragonvale\'s dynasty; restoration and preservation; The Core Keeper is missing the piece that would name an owner.'],['inv_bp_account','File 2, Devon\'s Account: a handful of references match the Dragonvale records; where the written record ends there is only Devon\'s memory.'],['inv_bp_baseline','File 3, The First Observations: a baseline from instruments and from divination, kept apart and then compared; one line Mimi circled twice.'],['inv_bp_annotated','File 6 (first entry), A Copy for Devon: Devon marked what he remembers, what he was told and what he only assumed; his notes are filed with the report and the team can ask him new questions.'],['inv_bp_network','File 4, What Held Without It: the Lunareth restoration sites are still maintaining what they restored, even with the Pearl at Fair Tide; nothing is said about what comes next.'],['inv_bp_authorise','What We Authorise: observation continues; nothing connects to the Horizon Engine without a written test proposal; Mimi\'s twice-circled impression is still unexplained.'],['inv_bp_copies','File 5, Two Copies, One Record: both Core Keeper copies descend from one incomplete source; the original owner is still unknown.']], done:null,
  concl:[
    ['confirmed','Devon\'s dragon abilities are hereditary, from his bloodline: not from the Pearl.','black_pearl_first_findings_confirmed'],
    ['confirmed','It is ancient, restorative and preserving, and can work with systems beyond Lunareth.','black_pearl_ancient_restorative_and_cross_system'],
    ['confirmed','The restoration network is now self-sustaining: the Pearl does not need to stay in Lunareth.','black_pearl_research_results_presented'],
    ['theory','The Pearl may be a key to forgotten history and lost knowledge: perhaps to the cycle of advancement, instability, loss and renewal found in both worlds.','five_patterns_across_two_worlds'],
    ['confirmed','A handful of the references in Devon\'s account match the Dragonvale records.','inv_bp_account'],
    ['unresolved','What happened after the line where the written record ends: only Devon\'s memory, which cannot be checked.','inv_bp_account'],
    ['confirmed','A baseline for the Pearl has been recorded by instrument and by divination, kept apart and compared. Most readings do not change.','inv_bp_baseline'],
    ['unresolved','What Mimi circled twice, and why she did not say.','inv_bp_baseline'],
    ['confirmed','Devon\'s account is now annotated: what he remembers, what he was told and what he only assumed. His notes are filed with the first report.','inv_bp_annotated'],
    ['confirmed','Custody in practice: the Pearl stays with San and Joel at Fair Tide, and the team consults Devon as new questions come up.','inv_bp_annotated'],
    ['confirmed','The Lunareth restoration sites keep maintaining what was already restored with the Pearl at Fair Tide. Devon has eyewitness notes on three of them.','inv_bp_network'],
    ['unresolved','Whether further restoration needs the Pearl: the comparison says nothing about what comes next.','inv_bp_network'],
    ['confirmed','Nothing connects to the Horizon Engine without a written test proposal: what is connected, what is measured, what stops it. Observation continues.','inv_bp_authorise'],
    ['unresolved','What Mimi felt on two readings a day apart (the line circled twice in the first observations): to be compared with Renn\'s log; the cause is open.','inv_bp_authorise'],
    ['confirmed','Both copies of the Core Keeper descend from one incomplete source: the same unusual word is mis-copied and the same line is missing, in the same place.','inv_bp_copies'],
    ['unresolved','The original owner: the trail ends one copy short of the original, and nobody who copied it had the whole of it.','inv_bp_copies'],
    ['unresolved','Who was its original owner? No record, mark or signature names them.','black_pearl_research_conclusions_and_next_steps'],
    ['unresolved','Is it one of a kind, or are there other Pearls? What risks does a fuller activation carry? Can its functions be expanded?','black_pearl_research_conclusions_and_next_steps'],
    ['unresolved','Custody: entrusted to San and Joel as custodians, not owners. Its ultimate fate is not decided.','black_pearl_entrusted_to_san_and_joel']]});
/* ---- the boss spot's screen, the win flag and the reading gate ---- */
(function(){
  const _hw = hzWin;
  hzWin = function(){
    const was = HB && HB.over, after = HB && HB.after, amb = HB && HB.boss && HB.boss.ambush;
    _hw();
    if(HB && HB.over === 'win' && !was){
      if(!amb) G.flags['hz_won_'+HB.key] = true;
      if(HB.key === 'leviathan') hzGrantGear();
      if(after){ const r = _hzInvest(after); if(Array.isArray(r)) flash(r); }   // the search the ambush interrupted now goes ahead
    }
    if(typeof checkSteps === 'function') checkSteps();
  };
})();
/* Jade's Crimson Repeater and Sally's Veilstring Bow: given once, after the leviathan (chapter 2) falls; also for saves that won it before the gear existed */
function hzGrantGear(){
  if(G.flags.hz_gear_given || !G.flags.hz_won_leviathan) return;
  G.flags.hz_gear_given = true; G.inv.crimson_repeater = (G.inv.crimson_repeater||0) + 1; G.inv.veilstring_bow = (G.inv.veilstring_bow||0) + 1;
  if(HB) hzLog('🎁 The Crimson Repeater (Jade) and the Veilstring Bow (Sally) are recovered from the wreckage. Equip them in the Equipment tab.');
  else toast('🎁 Crimson Repeater and Veilstring Bow added to the pack');
  save();
}
const _hzLB = hzLeaveBattle, _hzFl = hzFlee;
hzLeaveBattle = function(){ const back = HB && HB.after; _hzLB(); if(back){ tab = 'here'; render(); } };   // an ambush returns to the spot, where the search result is waiting
hzFlee = function(){ const back = HB && HB.after; _hzFl(); if(back){ tab = 'here'; render(); } };
const _hzRH = rHorizon;
rHorizon = function(){ hzGrantGear(); return _hzRH(); };
/* ambushes: searching some clue spots can start a short crew fight first; winning it lets the search go ahead, fleeing or losing skips it (no day passes) */
const _hzInvest = doInvestigate;
doInvestigate = function(id){
  const sp = spotById(id);
  if(sp && sp.hzAmbush && !HB && (G.clues[id]||0) < sp.need && Math.random() < .25){
    origin = 'here'; hzBattle(sp.hzAmbush); HB.after = id; tab = 'horizon'; return 'hz';
  }
  return _hzInvest(id);
};
[4,6,7,9,13,14,16,19,20,21,25,27,28,29,32,33,35,36,38,39,42,43,49,51,52,53,57,58].forEach(n => { const sp = spotById('hzq'+n); if(sp) sp.hzAmbush = n <= 32 ? 'violet_swarm' : n <= 48 ? 'lantern_raiders' : 'keeper_guards'; });
[134,135,136].forEach(n => { const sp = spotById('hzq'+n); if(sp) sp.hzAmbush = 'tide_shades'; });
function hzqFightUi(key){ origin = 'here'; hzBattle(key); tab = 'horizon'; render(); }

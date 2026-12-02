const questions = [
  {
    id: 1,
    type: "image",
    question: "What does this circular sign with a red border, blue background, and a single red diagonal line mean?",
    image: "/assets/signs/no-waiting.png",
    options: [
      "No stopping at any time",
      "No waiting",
      "Clearway",
      "No entry for vehicular traffic"
    ],
    correctAnswer: 2,
    explanation: "A round sign with a red border, blue background, and a single red diagonal stripe means 'No waiting'. You may stop briefly to pick up or set down passengers unless additional restrictions apply."
  },
  {
    id: 2,
    type: "video",
    question: "Watch the clip. As you approach the zebra crossing, what should you be prepared to do?",
    image: "/assets/videos/zebra-crossing-approach.mp4",
    options: [
      "Sound your horn to warn pedestrians",
      "Flash your headlights to let pedestrians know you are coming",
      "Slow down and be prepared to stop for pedestrians",
      "Accelerate quickly to clear the crossing before pedestrians step out"
    ],
    correctAnswer: 3,
    explanation: "You should watch out for pedestrians approaching or waiting to cross at a zebra crossing. Slow down and be prepared to stop to let them cross safely."
  },
  {
    id: 3,
    type: "image",
    question: "You see this triangular road sign ahead. What hazard should you expect?",
    image: "/assets/signs/two-way-traffic-crosses.png",
    options: [
      "Two-way traffic straight ahead",
      "Two-way traffic crosses a one-way road",
      "Dual carriageway ends",
      "Roundabout ahead"
    ],
    correctAnswer: 2,
    explanation: "A triangular warning sign showing horizontal arrows pointing in opposite directions indicates that two-way traffic crosses the one-way road you are currently driving on."
  },
  {
    id: 4,
    type: "video",
    question: "Watch the clip. Why is the cyclist riding in the centre of the lane?",
    image: "/assets/videos/cyclist-primary-position.mp4",
    options: [
      "To deliberately block traffic behind them",
      "Because they are preparing to turn left",
      "To make themselves more visible and discourage unsafe overtaking",
      "Because the road surface on the left is uneven"
    ],
    correctAnswer: 3,
    explanation: "Under the Highway Code, cyclists are advised to ride in the centre of the lane (the primary position) on quiet roads, in slower-moving traffic, and at the approach to junctions to make themselves clearly visible and prevent unsafe overtaking."
  },
  {
    id: 5,
    type: "image",
    question: "What do these zig-zag lines at a pedestrian crossing mean?",
    image: "/assets/road-markings/crossing-zig-zags.png",
    options: [
      "You may park here for up to 10 minutes",
      "You must not overtake or park in this area",
      "Buses and taxis only",
      "Loading and unloading is permitted"
    ],
    correctAnswer: 2,
    explanation: "Zig-zag lines at a pedestrian crossing indicate that you must not park or overtake the leading vehicle, as doing so would block the view of the crossing for other drivers and pedestrians."
  },
  {
    id: 6,
    type: "image",
    question: "What does this circular blue sign with a white arrow pointing straight ahead indicate?",
    image: "/assets/signs/ahead-only.png",
    options: [
      "One-way traffic",
      "Ahead only",
      "Priority over oncoming vehicles",
      "Motorway ahead"
    ],
    correctAnswer: 2,
    explanation: "Circular signs with a blue background give positive instructions. A white arrow pointing upwards means you must proceed ahead only."
  },
  {
    id: 7,
    type: "video",
    question: "Watch the clip. You are driving on a smart motorway and see a red 'X' above your lane. What must you do?",
    image: "/assets/videos/smart-motorway-red-x.mp4",
    options: [
      "Continue in the lane until you see an obstruction",
      "Slow down to 50 mph and stay in the lane",
      "Move out of the closed lane safely as soon as possible",
      "Stop immediately in the lane and switch on your hazard lights"
    ],
    correctAnswer: 3,
    explanation: "A red 'X' above a lane means the lane is closed. It is illegal to drive in a lane closed by a red 'X', so you must move out of it safely as soon as you can."
  },
  {
    id: 8,
    type: "text",
    question: "What is the national speed limit for a car towing a trailer on a dual carriageway in the UK?",
    options: [
      "50 mph",
      "60 mph",
      "70 mph",
      "40 mph"
    ],
    correctAnswer: 2,
    explanation: "When towing a trailer or caravan, the maximum speed limit on a dual carriageway or motorway is 60 mph (and 50 mph on single carriageways), even where national speed limit signs apply."
  },
  {
    id: 9,
    type: "image",
    question: "What does this triangular sign showing a horse and rider warn you about?",
    image: "/assets/signs/accompanied-horses.png",
    options: [
      "Bridleway crossing only",
      "Accompanied horses or ponies likely to be in or crossing the road",
      "No horses allowed on this road",
      "Racecourse ahead"
    ],
    correctAnswer: 2,
    explanation: "This warning sign alerts drivers that horses and riders may be on or crossing the road ahead. Slow down and pass wide and slow."
  },
  {
    id: 10,
    type: "video",
    question: "Watch the clip. As you approach the roundabout, a large lorry in the left lane is signalling left but swings out to the right. Why?",
    image: "/assets/videos/lorry-roundabout-swing.mp4",
    options: [
      "The driver has changed their mind and is turning right",
      "The lorry needs extra room to prevent its rear wheels from mounting the kerb",
      "The driver has left their indicator on by mistake",
      "The lorry is breaking down"
    ],
    correctAnswer: 2,
    explanation: "Long vehicles need extra road space to turn corners without their rear wheels cutting across the kerb or hitting street furniture. Give them plenty of room and never try to squeeze past on the inside."
  },
  {
    id: 11,
    type: "text",
    question: "What does a flashing amber beacon on a vehicle indicate?",
    options: [
      "The vehicle is an emergency ambulance",
      "The vehicle is slow-moving or stationary and poses a potential hazard",
      "The vehicle has priority at all junctions",
      "The vehicle is carrying dangerous chemicals"
    ],
    correctAnswer: 2,
    explanation: "Flashing amber beacons warn other road users of a slow-moving or stationary vehicle, such as a breakdown truck, road maintenance vehicle, or agricultural tractor."
  },
  {
    id: 12,
    type: "image",
    question: "What does this sign with a red circle and a silhouette of a car above a motorcycle mean?",
    image: "/assets/signs/no-motor-vehicles.png",
    options: [
      "No cars or motorcycles allowed",
      "Motor vehicles only",
      "No overtaking by cars or motorcycles",
      "Parking for cars and motorcycles only"
    ],
    correctAnswer: 1,
    explanation: "A red circle with a car and motorcycle inside means no motor vehicles are permitted beyond that point."
  },
  {
    id: 13,
    type: "video",
    question: "Watch the clip. You are driving in heavy rain and spray from the vehicle ahead reduces your visibility. What should you do?",
    image: "/assets/videos/motorway-spray-rain.mp4",
    options: [
      "Switch on your rear fog lights",
      "Drop back to increase your separation distance and use dipped headlights",
      "Move closer to the vehicle ahead to use its tyre tracks",
      "Use full-beam headlights to see through the spray"
    ],
    correctAnswer: 2,
    explanation: "In wet weather, stopping distances at least double. Increase your following gap, use dipped headlights so others can see you, and keep rear fog lights off unless visibility drops below 100 metres."
  },
  {
    id: 14,
    type: "text",
    question: "What colour are the reflective studs between the lanes on a motorway?",
    options: [
      "Red",
      "Amber",
      "White",
      "Green"
    ],
    correctAnswer: 3,
    explanation: "White studs mark the lanes or the middle of the road. Red studs mark the left edge of the carriageway, amber studs mark the central reservation, and green studs mark slip roads."
  },
  {
    id: 15,
    type: "image",
    question: "What does this circular sign with a red border and '20' inside mean?",
    image: "/assets/signs/speed-limit-20.png",
    options: [
      "Minimum speed limit of 20 mph",
      "Advisory speed limit of 20 mph",
      "Maximum speed limit of 20 mph",
      "20 yards to the next junction"
    ],
    correctAnswer: 3,
    explanation: "A number inside a red circle indicates a mandatory maximum speed limit. You must not exceed 20 mph."
  },
  {
    id: 16,
    type: "video",
    question: "Watch the clip. A pedestrian with a white stick and a red band is waiting to cross. What does this tell you?",
    image: "/assets/videos/deafblind-pedestrian.mp4",
    options: [
      "The pedestrian is blind only",
      "The pedestrian is deaf and blind",
      "The pedestrian is a school crossing patrol",
      "The pedestrian has a mobility impairment only"
    ],
    correctAnswer: 2,
    explanation: "A white stick with a red band indicates that the person is both deaf and blind. Take extra care, as they will neither see nor hear your vehicle approaching."
  },
  {
    id: 17,
    type: "text",
    question: "At a puffin crossing, which light sequence follows the green light for drivers?",
    options: [
      "Flashing amber, then red",
      "Steady amber, then red",
      "Red and amber together, then red",
      "Flashing green, then red"
    ],
    correctAnswer: 2,
    explanation: "Unlike pelican crossings, puffin crossings do not have a flashing amber phase. They follow the standard traffic light sequence: green, steady amber, red, red and amber, then green."
  },
  {
    id: 18,
    type: "text",
question: "What does a brown rectangular sign on a main road indicate?",
options: [
"Motorway route",
"Tourist attraction or place of interest",
"Diversion route",
"Ministry of Defence property"
],
correctAnswer: 2,
explanation: "Brown signs with white lettering indicate tourist attractions, historic sites, or recreational facilities."
},
{
id: 19,
type: "video",
question: "Watch the clip. You are approaching a pelican crossing and the amber light is flashing. What must you do?",
image: "/assets/videos/pelican-flashing-amber.mp4",
options: [
"Stop and wait for the green light",
"Give way to any pedestrians still on the crossing",
"Sound your horn to clear pedestrians from the road",
"Proceed immediately without slowing down"
],
correctAnswer: 2,
explanation: "A flashing amber light at a pelican crossing means you must give way to any pedestrians already on the crossing. If the crossing is clear, you may proceed."
},
{
id: 20,
type: "image",
question: "What does this triangular sign with a black cross inside mean?",
image: "/assets/signs/crossroads-ahead.png",
options: [
"Hospital ahead",
"Crossroads ahead",
"No entry",
"Level crossing without barrier"
],
correctAnswer: 2,
explanation: "A triangular warning sign containing a black cross warns of a crossroads ahead. Slow down and watch out for emerging traffic."
},
{
id: 21,
type: "text",
question: "What is the minimum legal tread depth for car tyres in the UK?",
options: [
"1.0 mm",
"1.6 mm",
"2.0 mm",
"3.0 mm"
],
correctAnswer: 2,
explanation: "Car tyres must have at least 1.6 mm of tread depth across the central three-quarters of the breadth of the tyre and around the entire outer circumference."
},
{
id: 22,
type: "video",
question: "Watch the clip. You are driving down a narrow country lane and meet a tractor coming the other way. What should you do?",
image: "/assets/videos/country-lane-passing.mp4",
options: [
"Force the tractor to reverse up the hill",
"Pull into a passing place on your left, or wait opposite one on your right",
"Drive onto the soft grass verge at full speed",
"Flash your headlights to make the tractor stop"
],
correctAnswer: 2,
explanation: "On single-track roads, pull into a passing place on your left. If the passing place is on your right, wait opposite it so the oncoming driver can pull into it."
},
{
id: 23,
type: "image",
question: "What does this blue rectangular sign with a white 'T' bar (red at the top) indicate?",
image: "/assets/signs/no-through-road.png",
options: [
"End of dual carriageway",
"One-way street",
"No through road",
"Clearway"
],
correctAnswer: 3,
explanation: "A blue rectangular sign with a white 'T' bar (red at the top) indicates a 'No through road' (cul-de-sac). A white arrow pointing straight up on a blue rectangle indicates a one-way street."
},
{
id: 24,
type: "text",
question: "When must you use dipped headlights during the day?",
options: [
"Only when driving on motorways",
"When visibility is seriously reduced (generally less than 100 metres)",
"Whenever you are driving in a 30 mph zone",
"Only when towing a trailer"
],
correctAnswer: 2,
explanation: "You must use headlights when visibility is seriously reduced—generally when you cannot see for more than 100 metres (328 feet)."
},
{
id: 25,
type: "video",
question: "Watch the clip. You are waiting to turn right at a box junction, and your exit road is clear, but oncoming traffic prevents you from turning. May you enter the box?",
image: "/assets/videos/box-junction-right-turn.mp4",
options: [
"No, you must never stop inside a yellow box junction",
"Yes, provided your exit road is clear and you are only prevented from turning by oncoming traffic",
"Yes, even if your exit road is blocked by stationary traffic",
"Only if there is a traffic warden directing you"
],
correctAnswer: 2,
explanation: "You may enter a yellow box junction when you want to turn right and are only stopped from doing so by oncoming traffic, or by other vehicles waiting to turn right, as long as your exit road is clear."
},
{
id: 26,
type: "image",
question: "What does this circular sign with a red border and a white horizontal bar across a red background mean?",
image: "/assets/signs/no-entry.png",
options: [
"No waiting",
"No entry for vehicular traffic",
"Stop and give way",
"Road closed ahead"
],
correctAnswer: 2,
explanation: "A red circle with a horizontal white bar means 'No entry for vehicular traffic'. You must not drive past this sign."
},
{
id: 27,
type: "text",
question: "What is the typical stopping distance at 50 mph in dry conditions?",
options: [
"36 metres (118 feet)",
"53 metres (175 feet)",
"73 metres (240 feet)",
"96 metres (315 feet)"
],
correctAnswer: 2,
explanation: "At 50 mph in dry weather, the typical thinking distance is 15 metres and braking distance is 38 metres, making a total stopping distance of 53 metres (175 feet)."
},
{
id: 28,
type: "video",
question: "Watch the clip. An emergency vehicle with flashing blue lights is approaching from behind on a busy road. What should you do?",
image: "/assets/videos/emergency-vehicle-behind.mp4",
options: [
"Drive through a red traffic light to get out of the way",
"Pull over safely where it won't endanger other road users or mount kerbs dangerously",
"Brake harshly in the middle of the lane",
"Accelerate above the speed limit to stay ahead of it"
],
correctAnswer: 2,
explanation: "Look for a safe place to pull over and let the emergency vehicle pass. Never break the law (such as running a red light or entering a bus lane) unless directed by a uniformed police officer."
},
{
id: 29,
type: "text",
question: "What does a single yellow line along the edge of the road indicate?",
options: [
"No waiting at any time",
"No waiting during the times shown on nearby signs",
"Loading and unloading is prohibited at all times",
"Parking permitted for residents only"
],
correctAnswer: 2,
explanation: "A single yellow line means no waiting (parking) during the times shown on nearby upright signs. Double yellow lines mean no waiting at any time."
},
{
id: 30,
type: "text",
question: "What does a green traffic light mean?",
options: [
"Proceed at maximum speed",
"You may go on if the way is clear",
"You have absolute right of way regardless of pedestrians",
"Prepare to stop"
],
correctAnswer: 2,
explanation: "A green light means you may proceed only if the way is clear. Take special care if you intend to turn left or right and give way to pedestrians who are crossing."
},
{
id: 31,
type: "video",
question: "Watch the clip. You are joining a motorway from a slip road. How should you merge with the motorway traffic?",
image: "/assets/videos/motorway-slip-road-merge.mp4",
options: [
"Stop at the end of the slip road and wait for a large gap",
"Match your speed to the traffic in the left-hand lane and merge into a safe gap",
"Force your way into the lane immediately as motorway traffic must give way",
"Drive along the hard shoulder until traffic clears"
],
correctAnswer: 2,
explanation: "Use the slip road to build up your speed to match the flow of traffic on the motorway, check your mirrors and blind spot, and merge smoothly into a safe gap without forcing other drivers to alter speed."
},
{
id: 32,
type: "image",
question: "What does this triangular sign showing a falling rocks symbol warn you about?",
image: "/assets/signs/falling-rocks.png",
options: [
"Loose chippings on the road surface",
"Risk of falling or fallen rocks on the road ahead",
"Quarry entrance ahead",
"Uneven road surface"
],
correctAnswer: 2,
explanation: "This warning sign alerts drivers to the risk of rocks falling onto the road or already lying in the carriageway ahead."
},
{
id: 33,
type: "text",
question: "How much clearance should you leave when overtaking a cyclist at speeds up to 30 mph?",
options: [
"At least 0.5 metres",
"At least 1.0 metre",
"At least 1.5 metres",
"At least 3.0 metres"
],
correctAnswer: 3,
explanation: "The Highway Code states that you should leave at least 1.5 metres (5 feet) when overtaking cyclists at speeds of up to 30 mph, and give them even more space at higher speeds."
},
{
id: 34,
type: "video",
question: "Watch the clip. As you approach a level crossing, the red lights begin to flash. What must you do?",
image: "/assets/videos/level-crossing-flashing-reds.mp4",
options: [
"Speed up to cross before the barriers come down",
"Stop behind the white stop line and wait",
"Proceed slowly if you cannot see a train",
"Reverse back down the road"
],
correctAnswer: 2,
explanation: "Twin flashing red lights at a level crossing mean you must stop behind the white line. Never cross once the lights start flashing, even if the barriers haven't lowered yet."
},
{
id: 35,
type: "image",
question: "What does this circular sign with a red border and a black car overtaking a red car mean?",
image: "/assets/signs/no-overtaking.png",
options: [
"Dual carriageway ahead",
"No overtaking",
"Overtaking permitted on the left",
"End of no-overtaking zone"
],
correctAnswer: 2,
explanation: "A circular sign with a red border showing a red car alongside a black car prohibits overtaking."
},
{
id: 36,
type: "text",
question: "What should you do if your vehicle breaks down on a motorway and you cannot reach an emergency refuge area?",
options: [
"Stay inside the vehicle with your seatbelt fastened",
"Pull onto the hard shoulder, exit via the left-hand doors, and wait behind the safety barrier",
"Place a warning triangle 45 metres behind your vehicle on the hard shoulder",
"Stand behind your car to wave traffic away"
],
correctAnswer: 2,
explanation: "Pull as far left onto the hard shoulder as possible, turn your wheels to the left, switch on hazard lights, exit from the left-hand side, and wait behind the barrier away from traffic. Never use a warning triangle on a motorway."
},
{
id: 37,
type: "video",
question: "Watch the clip. You are driving behind a bus that signals right to pull away from a bus stop in a built-up area. What should you do?",
image: "/assets/videos/bus-pulling-out.mp4",
options: [
"Sound your horn to claim your priority",
"Accelerate past quickly before it pulls out",
"Give way and let the bus pull out if it is safe to do so",
"Flash your headlights aggressively"
],
correctAnswer: 3,
explanation: "Give way to buses signalling to pull away from stops whenever you can do so safely, especially in built-up areas."
},
{
id: 38,
type: "image",
question: "What does this white 'H' painted on the road surface outside a property indicate?",
image: "/assets/road-markings/h-bar-marking.png",
options: [
"Hospital entrance",
"Helicopter landing zone",
"Advisory marking to keep a driveway or entrance clear",
"Hydrant location"
],
correctAnswer: 3,
explanation: "A white 'H'-bar marking is an advisory marking placed across driveways or entrances to remind drivers not to park there and block access."
},
{
id: 39,
type: "image",
question: "What does this triangular sign with a snowflake inside mean?",
image: "/assets/signs/ice-snow-risk.png",
options: [
"Ski resort ahead",
"Risk of ice or snow ahead",
"Cold storage facility",
"Fog warning"
],
correctAnswer: 2,
explanation: "A triangular warning sign with a snowflake alerts drivers to the potential presence of ice or snow on the road ahead."
},
{
id: 40,
type: "video",
question: "Watch the clip. You are approaching a mini-roundabout and want to turn right. How should you position your vehicle?",
image: "/assets/videos/mini-roundabout-right-turn.mp4",
options: [
"Keep to the left and drive straight over the painted circle",
"Approach in the right-hand position, signal right, and drive around the central markings",
"Stop on the roundabout to give way to traffic on your left",
"Signal left on approach and right on exit"
],
correctAnswer: 2,
explanation: "Treat a mini-roundabout like a normal roundabout: give way to traffic from the right, signal right, and pass around the central markings unless your vehicle is physically unable to do so."
},
{
id: 41,
type: "image",
question: "What does this blue rectangular sign with a white 'P' and a wheelchair symbol mean?",
image: "/assets/signs/disabled-parking.png",
options: [
"Parking for all vehicles for up to 15 minutes",
"Parking reserved for Blue Badge holders only",
"Hospital drop-off point",
"Pedestrianised zone"
],
correctAnswer: 2,
explanation: "This sign indicates parking spaces reserved strictly for vehicles displaying a valid Blue Badge."
},
{
id: 42,
type: "text",
question: "What is the maximum speed limit on a single carriageway road for a standard passenger car where no other speed signs are displayed?",
options: [
"50 mph",
"60 mph",
"70 mph",
"40 mph"
],
correctAnswer: 2,
explanation: "Where the national speed limit applies on a single carriageway road without street lights, the limit for cars and motorcycles is 60 mph."
},
{
id: 43,
type: "video",
question: "Watch the clip. You are driving at night on an unlit road and an oncoming vehicle approaches with full-beam headlights. What should you do?",
image: "/assets/videos/dazzled-by-headlights.mp4",
options: [
"Switch your own headlights to full beam in retaliation",
"Look towards the left-hand kerb and slow down or stop if dazzled",
"Close your eyes briefly until the car passes",
"Steer towards the centre of the road"
],
correctAnswer: 2,
explanation: "If you are dazzled by oncoming headlights, avoid looking directly at them. Look towards the left edge of the road and slow down or stop until your vision clears."
},
{
id: 44,
type: "image",
question: "What does this octagonal red sign with the word 'STOP' require you to do?",
image: "/assets/signs/stop-sign.png",
options: [
"Slow down and proceed if the road is clear",
"Come to a complete halt behind the solid white line before proceeding",
"Stop only if pedestrians are waiting",
"Give way only to traffic from the right"
],
correctAnswer: 2,
explanation: "A 'STOP' sign is mandatory. You must bring your vehicle to a complete standstill behind the solid white stop line, even if the junction appears completely clear."
},
{
id: 45,
type: "image",
question: "What do these double white lines in the centre of the road mean when the line nearest to you is solid?",
image: "/assets/road-markings/double-white-lines.png",
options: [
"You may cross the line to overtake slow-moving cars",
"You must not cross or straddle the line unless overtaking a stationary vehicle, cyclist, horse, or road maintenance vehicle travelling at 10 mph or less",
"You may park alongside the solid line",
"The road ahead is one-way"
],
correctAnswer: 2,
explanation: "When the line nearest you is continuous (solid), you must not cross or straddle it except to enter side premises or pass a stationary vehicle, cyclist, horse, or maintenance vehicle going 10 mph or less."
},
{
id: 46,
type: "video",
question: "Watch the clip. You are approaching a parked ice-cream van with children nearby. What is the main hazard?",
image: "/assets/videos/ice-cream-van-hazard.mp4",
options: [
"The van may pull out suddenly without signalling",
"Children may run out from behind or in front of the van without looking",
"The van's chimes may distract your sat-nav",
"Other drivers will park in the middle of the road"
],
correctAnswer: 2,
explanation: "Children are easily distracted near ice-cream vans and may run out into the road from behind the vehicle without checking for traffic. Slow down and watch carefully."
},
{
id: 47,
type: "image",
question: "What does this circular sign with a red border and '4.4m' (14'-6\") inside indicate?",
image: "/assets/signs/height-limit.png",
options: [
"Maximum vehicle width",
"Maximum vehicle length",
"No vehicles over the height shown",
"Minimum bridge clearance"
],
correctAnswer: 3,
explanation: "Arrows pointing downwards from the top and upwards from the bottom inside a red circle indicate a mandatory maximum height limit."
},
{
id: 48,
type: "text",
question: "When should you use your vehicle's horn?",
options: [
"To greet a friend on the pavement",
"To signal your annoyance at another driver's mistake",
"To warn other road users of your presence when there is danger",
"Between 11:30 pm and 7:00 am in built-up areas"
],
correctAnswer: 3,
explanation: "Use your horn only to warn others of your presence when necessary for safety. You must not use it aggressively or while stationary, and never in built-up areas between 11:30 pm and 7:00 am except in an emergency."
},
{
id: 49,
type: "video",
question: "Watch the clip. You are driving in dense fog and can no longer see the car ahead of you. What lights should you use?",
image: "/assets/videos/dense-fog-driving.mp4",
options: [
"Sidelights only",
"Dipped headlights and front/rear fog lights",
"Full-beam headlights",
"Hazard warning lights while driving"
],
correctAnswer: 2,
explanation: "When visibility drops below 100 metres in fog, switch on dipped headlights and fog lights. Remember to turn fog lights off once visibility improves so you do not dazzle other drivers."
},
{
id: 50,
type: "image",
question: "What does this yellow-backed sign with 'AVERAGE SPEED CHECK' and a camera symbol mean?",
image: "/assets/signs/average-speed-cameras.png",
options: [
"Speed cameras are switched off",
"Your speed is calculated between two or more camera points over a stretch of road",
"Only lorries are monitored for speed",
"Temporary 20 mph zone"
],
correctAnswer: 2,
explanation: "Average speed cameras measure the time it takes for your vehicle to travel between multiple camera points to ensure you maintain a legal speed throughout the entire zone."
}
];

export default questions;

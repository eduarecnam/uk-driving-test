const questions = [
  {
    id: 1,
    type: "image",
    question: "What does this circular sign with a red border, blue background, and a single red diagonal line mean?",
    image: "/public/images/driving_image1.jpeg",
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
    video: "/public/images/driving_video1.mp4",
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
    image: "/public/images/driving_image2.jpeg",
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
    video: "/public/images/driving_video2.mp4",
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
    image: "/public/images/driving_image1.jpeg",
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
    image: "/public/images/driving_image2.jpeg",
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
    video: "/public/images/driving_video1.mp4",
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
    image: "/public/images/driving_image1.jpeg",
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
    video: "/public/images/driving_video2.mp4",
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
    image: "/public/images/driving_image2.jpeg",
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
    video: "/public/images/driving_video1.mp4",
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
    explanation: "White studs mark the lanes or the middle of the road. Red studs mark the left edge, amber marks the central reservation, and green marks slip roads."
  }
];

export default questions;
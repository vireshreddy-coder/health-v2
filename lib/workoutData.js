// lib/workoutData.js — 6-day split, back & knee safe

export const workoutPlan = [
  {
    day: 1,
    name: 'Push Day',
    focus: 'Chest · Shoulders · Triceps',
    emoji: '💪',
    accentColor: '#FF5C35',
    duration: '50–60 min',
    exercises: [
      { id: 'inc_db_press',   name: 'Incline DB Press',                  sets: 4, reps: '10–12', rest: '90s',  notes: 'Control the descent — feel the chest stretch at the bottom.' },
      { id: 'cable_fly',      name: 'Cable Chest Fly',                   sets: 3, reps: '12–15', rest: '60s',  notes: 'Slight elbow bend throughout. Squeeze hard at center.' },
      { id: 'lat_raise',      name: 'Lateral Raises',                    sets: 4, reps: '15–20', rest: '45s',  notes: 'Light weight. Lead with elbows, no shoulder shrugging.' },
      { id: 'seated_press',   name: 'Seated DB Shoulder Press',          sets: 3, reps: '10–12', rest: '90s',  notes: 'Seated = back protected. Control the descent fully.' },
      { id: 'tri_pushdown',   name: 'Tricep Cable Pushdown',             sets: 3, reps: '12–15', rest: '60s',  notes: 'Elbows tucked, full lockout at the bottom.' },
      { id: 'oh_tri',         name: 'Overhead Tricep Extension (seated)',sets: 3, reps: '12',    rest: '60s',  notes: 'Seated for back safety. Slow and controlled.' },
      { id: 'face_pull',      name: 'Face Pulls',                        sets: 3, reps: '15–20', rest: '45s',  notes: 'Crucial for shoulder health. External rotate at the end position.' },
    ],
  },
  {
    day: 2,
    name: 'Pull Day',
    focus: 'Back · Biceps',
    emoji: '🏋️',
    accentColor: '#4A9EFF',
    duration: '50–60 min',
    exercises: [
      { id: 'lat_pulldown',   name: 'Lat Pulldown',                      sets: 4, reps: '10–12', rest: '90s',  notes: 'Pull to upper chest. Retract shoulder blades at the bottom.' },
      { id: 'seated_row',     name: 'Seated Cable Row (neutral grip)',    sets: 4, reps: '10–12', rest: '90s',  notes: 'Neutral spine throughout. Drive elbows straight back.' },
      { id: 'single_row',     name: 'Single Arm DB Row',                  sets: 3, reps: '12',    rest: '60s',  notes: 'Knee on bench for back support. Full range of motion.' },
      { id: 'straight_pull',  name: 'Straight Arm Pulldown',             sets: 3, reps: '12–15', rest: '60s',  notes: 'Great lat isolation with no spinal loading.' },
      { id: 'ez_curl',        name: 'EZ Bar Curl',                       sets: 3, reps: '10–12', rest: '75s',  notes: 'Full range. Slow the negative (3 sec down).' },
      { id: 'hammer_curl',    name: 'Hammer Curl',                       sets: 3, reps: '12',    rest: '60s',  notes: 'Builds brachialis — adds serious arm thickness.' },
      { id: 'incline_curl',   name: 'Incline DB Curl',                   sets: 3, reps: '12',    rest: '60s',  notes: 'Maximum bicep stretch. Builds the peak.' },
    ],
  },
  {
    day: 3,
    name: 'Core & Abs',
    focus: 'Abs · Obliques · Spine Stability',
    emoji: '🔥',
    accentColor: '#B8FF00',
    duration: '40–45 min',
    warning: 'All exercises selected for disc safety. Do NOT do traditional crunches or sit-ups.',
    exercises: [
      { id: 'dead_bug',       name: 'Dead Bug',                          sets: 3, reps: '10 each side', rest: '45s', notes: '✓ BACK SAFE — Press lower back flat into the floor the entire time.' },
      { id: 'bird_dog',       name: 'Bird Dog',                          sets: 3, reps: '12 each side', rest: '45s', notes: '✓ BACK SAFE — Spine neutral. Reach long before lifting.' },
      { id: 'mcgill_curl',    name: 'McGill Curl-Up',                    sets: 3, reps: '8',            rest: '60s', notes: '✓ BACK SAFE — One knee bent, hands under lower back, tiny lift.' },
      { id: 'plank',          name: 'Plank',                             sets: 3, reps: '45–60 sec',    rest: '60s', notes: 'Squeeze glutes and abs hard. No sagging hips.' },
      { id: 'side_plank',     name: 'Side Plank',                        sets: 3, reps: '30 sec each',  rest: '45s', notes: 'Key for obliques without spinal flexion. Build the time up.' },
      { id: 'cable_crunch',   name: 'Kneeling Cable Crunch',             sets: 3, reps: '15',           rest: '60s', notes: 'Crunch with abs — not hip flexors. Short controlled range.' },
      { id: 'hanging_knee',   name: 'Hanging Knee Raise',                sets: 3, reps: '12–15',        rest: '60s', notes: 'Curl pelvis up at top. Captain chair works too.' },
      { id: 'russian_twist',  name: 'Russian Twist (BW or light plate)', sets: 3, reps: '20 total',     rest: '45s', notes: 'Slow and deliberate. Feel the obliques working.' },
    ],
  },
  {
    day: 4,
    name: 'Legs',
    focus: 'Glutes · Hamstrings · Quads',
    emoji: '🦵',
    accentColor: '#9B6DFF',
    duration: '55–65 min',
    warning: 'Modified for knee safety. No deep loaded squats. Focus on glutes & hamstrings.',
    exercises: [
      { id: 'glute_bridge',   name: 'Glute Bridge (warm-up)',            sets: 2, reps: '15',           rest: '45s', notes: '✓ KNEE SAFE — Activates glutes before loading. Never skip this.' },
      { id: 'bss',            name: 'Bulgarian Split Squat',             sets: 4, reps: '10 each leg',  rest: '90s', notes: '✓ KNEE SAFE — Shorter ROM. Place front foot further forward.' },
      { id: 'leg_press',      name: 'Leg Press (partial range)',         sets: 4, reps: '12',           rest: '90s', notes: '✓ KNEE SAFE — Stop at 90° max. Never full depth.' },
      { id: 'leg_curl',       name: 'Lying Leg Curl',                    sets: 4, reps: '12',           rest: '75s', notes: 'Targets hamstrings directly. Control the negative.' },
      { id: 'rdl',            name: 'Romanian Deadlift (light DBs)',     sets: 3, reps: '12',           rest: '90s', notes: '✓ BACK SAFE — Light weight only. Feel the hamstring stretch.' },
      { id: 'hip_thrust',     name: 'Hip Thrust (barbell / smith)',      sets: 4, reps: '12',           rest: '90s', notes: 'Best glute builder. Drive through heels. Spine stays neutral.' },
      { id: 'calf_raise',     name: 'Standing Calf Raise',               sets: 4, reps: '15–20',        rest: '45s', notes: 'Full range of motion. Pause at the bottom stretch.' },
    ],
  },
  {
    day: 5,
    name: 'Recovery & Mobility',
    focus: 'Flexibility · Spine Health · Hamstrings',
    emoji: '🧘',
    accentColor: '#00E87A',
    duration: '30–40 min',
    warning: 'This day is NOT optional. Mobility work directly protects your disc and knees long-term.',
    exercises: [
      { id: 'ham_stretch',    name: 'Hamstring Stretch (standing/seated)', sets: 3, reps: '45 sec each', rest: '15s', notes: 'Tight hamstrings = lower back pain. Keep back flat, not rounded.' },
      { id: 'hip_flexor',     name: '90/90 Hip Flexor Stretch',           sets: 3, reps: '45 sec each', rest: '15s', notes: 'Tight hip flexors pull directly on the spine. Critical for you.' },
      { id: 'cat_cow',        name: 'Cat-Cow (slow)',                      sets: 3, reps: '10 reps',     rest: '15s', notes: 'Gentle spine mobilization. Breathe through each rep fully.' },
      { id: 'thoracic',       name: 'Thoracic Spine Rotation',            sets: 2, reps: '10 each side', rest: '15s', notes: 'Reduces stiffness. Directly improves football and padel.' },
      { id: 'pigeon',         name: 'Pigeon Pose / Figure 4',             sets: 2, reps: '60 sec each', rest: '15s', notes: 'Opens hips. Reduces tension through the knees indirectly.' },
      { id: 'foam_roll',      name: 'Foam Roll (hamstrings, IT band, upper back)', sets: 1, reps: '5–8 min', rest: '0', notes: 'Slow rolls. Pause 20–30 seconds on tight spots.' },
      { id: 'walk',           name: 'Light Walk (outdoors if possible)',  sets: 1, reps: '20–30 min',   rest: '0',  notes: 'Low impact active recovery. Great for fat burning and mood.' },
    ],
  },
  {
    day: 6,
    name: 'Sport Day',
    focus: 'Football · Padel · Active Cardio',
    emoji: '⚽',
    accentColor: '#FF5C35',
    duration: 'Variable',
    exercises: [
      { id: 'warmup',         name: 'Dynamic Warm-up',                   sets: 1, reps: '5–10 min',    rest: '0',  notes: 'Leg swings, hip circles, light jog. Never skip this before sport.' },
      { id: 'sport',          name: 'Football / Padel Session',          sets: 1, reps: 'Full session', rest: '0',  notes: 'Thursday football counts here. Padel replaces or adds to this.' },
      { id: 'cooldown',       name: 'Cool Down + Stretch',               sets: 1, reps: '10 min',      rest: '0',  notes: 'Hamstrings and calves especially after sport. Your body needs it.' },
    ],
  },
]

export function getWorkoutForDay(dayNum) {
  return workoutPlan[(dayNum - 1) % 6]
}

export const supplementSchedule = {
  morning:    ['D3', 'Multivitamin', 'Ashwagandha', 'Collagen Peptides'],
  workout:    ['Creatine (5g)', 'Protein Shake'],
  night:      ['Magnesium'],
  optional:   ['NMN 250–500mg (NAD+ precursor, take morning, empty stomach)'],
}

export const supplementNotes = {
  'D3':                 'Take with fatty food for absorption. Supports testosterone, mood, immunity.',
  'Multivitamin':       'Covers micronutrient gaps especially on a calorie deficit.',
  'Ashwagandha':        'Reduces cortisol (belly fat), supports energy and stress response.',
  'Collagen Peptides':  'Supports joints, skin, and connective tissue. Good for disc and knees.',
  'Creatine (5g)':      'Best-studied supplement for strength + muscle. Any time of day works.',
  'Protein Shake':      'Count toward daily 160g protein goal. Just water — no fruit add-ons.',
  'Magnesium':          'Improves sleep quality. Take 30–60 min before bed. Use glycinate form.',
  'NMN 250–500mg (NAD+ precursor, take morning, empty stomach)':
    'Oral NMN raises NAD+ levels linked to energy production, cellular repair, and longevity. Take on empty stomach in the morning.',
}

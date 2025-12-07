import React, { useState } from 'react';
import { Calendar, Dumbbell, Waves, Mountain, Bike, Clock, ChevronRight, ChevronLeft, AlertTriangle, CheckCircle, Target, Flame, Shield, Info, Home, List, BookOpen } from 'lucide-react';

const phases = {
  foundation: {
    name: "Foundation Phase",
    dates: "Nov 30 - Dec 21",
    weeks: "Weeks 1-3",
    focus: "Build base endurance, establish movement patterns, groove Indo Board skills",
    color: "blue"
  },
  build: {
    name: "Build Phase", 
    dates: "Dec 22 - Jan 11",
    weeks: "Weeks 4-6",
    focus: "Increase volume and intensity, develop work capacity",
    color: "purple"
  },
  snowPrep: {
    name: "Snow Prep Ramp-Up",
    dates: "Jan 12 - Feb 8",
    weeks: "Weeks 7-10",
    focus: "Peak snowboard readiness, maintain paddle endurance, explosive power",
    color: "cyan"
  },
  maintain: {
    name: "Maintain & Perform",
    dates: "Feb 9+",
    weeks: "Week 11+",
    focus: "Maintain gains, perform on trips, active recovery emphasis",
    color: "green"
  }
};

const workouts = {
  day1: {
    title: "Paddling Endurance Focus",
    duration: "50 min",
    icon: Waves,
    color: "from-blue-500 to-cyan-500",
    goal: "Build anterior delt endurance and paddle-specific work capacity",
    phases: {
      foundation: {
        warmup: [
          { name: "Arm Circles", duration: "30 sec each direction", notes: "Progressive size increase" },
          { name: "Band Pull-Aparts (or towel)", duration: "15 reps", notes: "Light, focus on scapular retraction" },
          { name: "Cat-Cow", duration: "10 reps", notes: "Thoracic mobility focus" },
          { name: "Prone Y-T-W Raises", duration: "8 each position", notes: "No weight, activation only" }
        ],
        main: [
          { name: "Prone Paddle Simulation on Floor", sets: "3", reps: "30 sec", rest: "30 sec", notes: "Mimic paddle stroke, chest on pillow/cushion", kettlebell: null },
          { name: "KB Front Raise Endurance", sets: "3", reps: "15-20", rest: "45 sec", notes: "Slow tempo, control descent", kettlebell: "10kg" },
          { name: "Push-Up Position Hold", sets: "3", reps: "30 sec", rest: "30 sec", notes: "Focus on scapular position" },
          { name: "KB High Pull", sets: "3", reps: "12 each arm", rest: "45 sec", notes: "Paddle catch simulation", kettlebell: "10kg" },
          { name: "Prone Superman Hold", sets: "3", reps: "20 sec", rest: "30 sec", notes: "Arms extended forward" },
          { name: "KB Halo", sets: "2", reps: "8 each direction", rest: "30 sec", notes: "Shoulder mobility under load", kettlebell: "10kg" }
        ],
        finisher: [
          { name: "Paddle Burnout", duration: "2 min", notes: "Prone position, continuous arm movement until failure, rest 30 sec, repeat x2" }
        ]
      },
      build: {
        warmup: [
          { name: "Arm Circles", duration: "30 sec each direction", notes: "Progressive size increase" },
          { name: "Band Pull-Aparts (or towel)", duration: "20 reps", notes: "Light, focus on scapular retraction" },
          { name: "Cat-Cow", duration: "10 reps", notes: "Thoracic mobility focus" },
          { name: "Prone Y-T-W Raises", duration: "10 each position", notes: "No weight, activation only" }
        ],
        main: [
          { name: "Prone Paddle Simulation", sets: "4", reps: "45 sec", rest: "30 sec", notes: "Increase intensity, add light wrist weights if available", kettlebell: null },
          { name: "KB Front Raise Endurance", sets: "4", reps: "20-25", rest: "45 sec", notes: "Last set to failure", kettlebell: "10kg" },
          { name: "Push-Up to Downward Dog Flow", sets: "3", reps: "10", rest: "45 sec", notes: "Full ROM push-up + pike" },
          { name: "KB High Pull", sets: "4", reps: "15 each arm", rest: "45 sec", notes: "Increase tempo", kettlebell: "10kg" },
          { name: "KB Overhead Hold March", sets: "3", reps: "30 sec each arm", rest: "30 sec", notes: "Shoulder stability", kettlebell: "10kg" },
          { name: "KB Halo", sets: "3", reps: "10 each direction", rest: "30 sec", notes: "Continuous movement", kettlebell: "10kg" }
        ],
        finisher: [
          { name: "Paddle Burnout", duration: "3 min", notes: "Prone position, continuous arm movement, aim for 90 sec before first rest, then 30 sec rest, continue" }
        ]
      },
      snowPrep: {
        warmup: [
          { name: "Arm Circles", duration: "30 sec each direction", notes: "Progressive size increase" },
          { name: "Band Pull-Aparts (or towel)", duration: "20 reps", notes: "Moderate tempo" },
          { name: "Cat-Cow", duration: "10 reps", notes: "Thoracic mobility focus" },
          { name: "Prone Y-T-W Raises", duration: "10 each position", notes: "Light KB optional", kettlebell: "10kg optional" }
        ],
        main: [
          { name: "Prone Paddle Simulation", sets: "3", reps: "60 sec", rest: "30 sec", notes: "Maintain intensity throughout", kettlebell: null },
          { name: "KB Front Raise Endurance", sets: "3", reps: "20", rest: "45 sec", notes: "Maintain quality - don't increase, maintain", kettlebell: "10kg" },
          { name: "Push-Up Variations", sets: "3", reps: "12", rest: "45 sec", notes: "Wide, narrow, standard - 4 each" },
          { name: "KB High Pull", sets: "3", reps: "12 each arm", rest: "45 sec", notes: "Quality over quantity", kettlebell: "10kg" },
          { name: "Prone Superman Hold", sets: "3", reps: "30 sec", rest: "30 sec", notes: "Arms extended forward" }
        ],
        finisher: [
          { name: "Paddle Burnout", duration: "2 min", notes: "Maintain ability, don't peak - you're maintaining while focusing on snow prep" }
        ]
      }
    }
  },
  day2: {
    title: "Power + Explosiveness",
    duration: "50 min",
    icon: Flame,
    color: "from-orange-500 to-red-500",
    goal: "Build explosive power for paddle pop-ups and snowboard responsiveness",
    phases: {
      foundation: {
        warmup: [
          { name: "Hip Circles", duration: "10 each direction", notes: "Standing, hands on hips" },
          { name: "Leg Swings", duration: "10 each leg, each direction", notes: "Front-back and side-to-side" },
          { name: "Squat to Stand", duration: "8 reps", notes: "Hamstring and hip mobility" },
          { name: "Explosive Step-Backs", duration: "10 each leg", notes: "Quick reverse lunge, no weight" }
        ],
        main: [
          { name: "KB Swing", sets: "4", reps: "15", rest: "45 sec", notes: "Hip hinge power - foundational", kettlebell: "20kg" },
          { name: "Explosive Push-Up", sets: "3", reps: "8", rest: "60 sec", notes: "Hands leave ground, land soft" },
          { name: "KB Goblet Squat", sets: "3", reps: "12", rest: "45 sec", notes: "Controlled tempo, explosive up", kettlebell: "20kg" },
          { name: "Plyo Lunge (no jump)", sets: "3", reps: "8 each leg", rest: "45 sec", notes: "Quick switch, feet stay low" },
          { name: "KB Clean", sets: "3", reps: "8 each arm", rest: "45 sec", notes: "Learn the pattern, moderate power", kettlebell: "10kg" },
          { name: "Burpee (step back version)", sets: "3", reps: "8", rest: "60 sec", notes: "Pop-up simulation, control the movement" }
        ],
        finisher: [
          { name: "Tabata KB Swings", duration: "4 min", notes: "20 sec work, 10 sec rest, 8 rounds", kettlebell: "10kg" }
        ]
      },
      build: {
        warmup: [
          { name: "Hip Circles", duration: "10 each direction", notes: "Standing, hands on hips" },
          { name: "Leg Swings", duration: "10 each leg, each direction", notes: "Front-back and side-to-side" },
          { name: "Squat to Stand", duration: "10 reps", notes: "Hamstring and hip mobility" },
          { name: "Explosive Step-Backs", duration: "12 each leg", notes: "Quick reverse lunge, no weight" }
        ],
        main: [
          { name: "KB Swing", sets: "5", reps: "15", rest: "45 sec", notes: "Power through full extension", kettlebell: "20kg" },
          { name: "Clapping Push-Up", sets: "4", reps: "6-8", rest: "60 sec", notes: "Maximum explosion, modify if needed" },
          { name: "KB Goblet Squat + Press", sets: "4", reps: "10", rest: "60 sec", notes: "Thruster movement", kettlebell: "20kg" },
          { name: "Split Squat Jump (low)", sets: "3", reps: "6 each leg", rest: "60 sec", notes: "Quick feet, minimal air time" },
          { name: "KB Clean + Press", sets: "4", reps: "6 each arm", rest: "60 sec", notes: "Full extension, controlled catch", kettlebell: "10kg" },
          { name: "Burpee (explosive)", sets: "4", reps: "8", rest: "60 sec", notes: "Jump at top, fast pop-up" }
        ],
        finisher: [
          { name: "EMOM KB Complex", duration: "6 min", notes: "Every minute: 5 swings + 3 cleans + 2 presses (each arm)", kettlebell: "10kg" }
        ]
      },
      snowPrep: {
        warmup: [
          { name: "Hip Circles", duration: "10 each direction", notes: "Standing, hands on hips" },
          { name: "Leg Swings", duration: "10 each leg, each direction", notes: "Front-back and side-to-side" },
          { name: "Lateral Lunge Flow", duration: "8 each side", notes: "Snowboard-specific hip mobility" },
          { name: "Rotational Reaches", duration: "10 each side", notes: "Standing torso rotation" }
        ],
        main: [
          { name: "KB Swing", sets: "4", reps: "12", rest: "45 sec", notes: "Maintain power, slightly reduced volume for leg management", kettlebell: "20kg" },
          { name: "Explosive Push-Up", sets: "3", reps: "8", rest: "60 sec", notes: "Maintain upper body power" },
          { name: "KB Lateral Lunge", sets: "3", reps: "8 each side", rest: "45 sec", notes: "Snowboard edge-to-edge simulation", kettlebell: "10kg" },
          { name: "Rotational KB Chop", sets: "3", reps: "10 each side", rest: "45 sec", notes: "Core rotation power", kettlebell: "10kg" },
          { name: "KB Clean + Rotational Press", sets: "3", reps: "6 each arm", rest: "60 sec", notes: "Press with slight torso rotation", kettlebell: "10kg" },
          { name: "Skater Bounds (controlled)", sets: "4", reps: "8 each side", rest: "60 sec", notes: "Lateral power, stick the landing" }
        ],
        finisher: [
          { name: "Lateral Power Circuit", duration: "5 min", notes: "30 sec skater bounds, 30 sec rest x 5 rounds - snowboard edge work" }
        ]
      }
    }
  },
  day3: {
    title: "Shoulder Stability + Indo Board",
    duration: "40 min",
    icon: Mountain,
    color: "from-emerald-500 to-teal-500",
    goal: "Shoulder health, balance mastery, snowboard-specific movement patterns",
    phases: {
      foundation: {
        warmup: [
          { name: "Shoulder CARS", duration: "5 each arm", notes: "Controlled Articular Rotations - slow circles" },
          { name: "Thread the Needle", duration: "8 each side", notes: "Thoracic rotation" },
          { name: "Wrist Circles", duration: "20 each direction", notes: "Often neglected for Indo work" },
          { name: "Indo Board: Get On Practice", duration: "5 attempts", notes: "Safe mount/dismount, both feet" }
        ],
        main: [
          { name: "Indo Board: Basic Balance Hold", sets: "4", reps: "30 sec", rest: "30 sec", notes: "⚠️ TWO FEET AT ALL TIMES - neutral stance", equipment: "Indo Board" },
          { name: "Indo Board: Weight Shift Side-to-Side", sets: "3", reps: "10 each side", rest: "30 sec", notes: "⚠️ Both feet planted - shift weight, don't lift", equipment: "Indo Board" },
          { name: "KB Turkish Get-Up (partial)", sets: "2", reps: "3 each side", rest: "60 sec", notes: "Floor to seated only - shoulder stability", kettlebell: "10kg" },
          { name: "Indo Board: Arm Raise Balance", sets: "3", reps: "8 raises", rest: "30 sec", notes: "⚠️ Both feet planted - raise arms overhead while balanced", equipment: "Indo Board" },
          { name: "Face Pull (band or cable)", sets: "3", reps: "15", rest: "30 sec", notes: "External rotation emphasis - use towel if no band" },
          { name: "Indo Board: Surf Stance Hold", sets: "3", reps: "30 sec each stance", rest: "30 sec", notes: "⚠️ Both feet planted - regular and goofy stance", equipment: "Indo Board" }
        ],
        finisher: [
          { name: "Indo Board Balance Challenge", duration: "3 min", notes: "⚠️ Both feet always - maintain balance as long as possible, count touches" }
        ]
      },
      build: {
        warmup: [
          { name: "Shoulder CARS", duration: "5 each arm", notes: "Controlled Articular Rotations - slow circles" },
          { name: "Thread the Needle", duration: "10 each side", notes: "Thoracic rotation" },
          { name: "Wrist Circles", duration: "20 each direction", notes: "Prep for loaded balance work" },
          { name: "Indo Board: Dynamic Weight Shifts", duration: "1 min", notes: "⚠️ Both feet - continuous controlled movement" }
        ],
        main: [
          { name: "Indo Board: Balance Hold + KB Hold", sets: "4", reps: "30 sec", rest: "45 sec", notes: "⚠️ TWO FEET - hold KB at chest", equipment: "Indo Board", kettlebell: "10kg" },
          { name: "Indo Board: Snowboard Stance Transitions", sets: "4", reps: "6 transitions", rest: "45 sec", notes: "⚠️ Both feet planted - regular to goofy, weight shift only", equipment: "Indo Board" },
          { name: "KB Turkish Get-Up (full)", sets: "2", reps: "2 each side", rest: "90 sec", notes: "Full movement - shoulder stability throughout", kettlebell: "10kg" },
          { name: "Indo Board: Eyes Closed Hold", sets: "3", reps: "15 sec", rest: "30 sec", notes: "⚠️ TWO FEET - proprioception challenge", equipment: "Indo Board" },
          { name: "KB Windmill", sets: "3", reps: "6 each side", rest: "45 sec", notes: "Shoulder stability + hip mobility", kettlebell: "10kg" },
          { name: "Indo Board: KB Press While Balanced", sets: "3", reps: "6 each arm", rest: "45 sec", notes: "⚠️ Both feet planted - light weight, control", equipment: "Indo Board", kettlebell: "10kg" }
        ],
        finisher: [
          { name: "Indo Board Flow", duration: "4 min", notes: "⚠️ Both feet always - continuous movement: weight shifts + arm movements + stance changes" }
        ]
      },
      snowPrep: {
        warmup: [
          { name: "Shoulder CARS", duration: "5 each arm", notes: "Controlled Articular Rotations" },
          { name: "Hip 90/90 Transitions", duration: "8 each side", notes: "Hip mobility for snowboard turns" },
          { name: "Ankle Circles", duration: "15 each direction, each foot", notes: "Boot mobility prep" },
          { name: "Indo Board: Aggressive Weight Shifts", duration: "90 sec", notes: "⚠️ Both feet - simulate edge transitions" }
        ],
        main: [
          { name: "Indo Board: Snowboard Carve Simulation", sets: "5", reps: "45 sec", rest: "30 sec", notes: "⚠️ TWO FEET ALWAYS - continuous heel-toe weight shifts, arms for balance", equipment: "Indo Board" },
          { name: "Indo Board: KB Rotation Hold", sets: "4", reps: "8 each side", rest: "30 sec", notes: "⚠️ Both feet planted - hold KB, rotate torso, maintain balance", equipment: "Indo Board", kettlebell: "10kg" },
          { name: "KB Turkish Get-Up", sets: "2", reps: "2 each side", rest: "90 sec", notes: "Maintain shoulder stability work", kettlebell: "10kg" },
          { name: "Indo Board: Eyes Closed Snowboard Stance", sets: "4", reps: "20 sec each stance", rest: "30 sec", notes: "⚠️ TWO FEET - eyes closed, regular + goofy", equipment: "Indo Board" },
          { name: "Indo Board: Reach Challenges", sets: "3", reps: "6 reaches each direction", rest: "30 sec", notes: "⚠️ Both feet planted - reach forward, sideways, overhead while balanced", equipment: "Indo Board" },
          { name: "Indo Board: Speed Carve Drill", sets: "4", reps: "30 sec", rest: "30 sec", notes: "⚠️ Both feet planted - rapid controlled weight shifts, toe-heel-toe", equipment: "Indo Board" }
        ],
        finisher: [
          { name: "Indo Board: Snowboard Run Simulation", duration: "5 min", notes: "⚠️ Both feet ALWAYS - 45 sec 'runs' with stance changes, weight shifts, arm balance, 15 sec rest between" }
        ]
      }
    }
  }
};

const safetyReminders = [
  "TWO FEET on Indo Board at ALL times",
  "No single-leg stands or movements",
  "No jumping on or off the board",
  "No spinning or turning while on board",
  "Mount and dismount with control",
  "Keep a wall or sturdy object nearby when learning",
  "Clear the area of obstacles before starting"
];

const cyclingGuidelines = {
  foundation: {
    frequency: "2 sessions/week",
    duration: "45-60 min",
    intensity: "Zone 2 (conversational pace) - build base",
    notes: "Focus on cadence (85-95 RPM), proper bike fit, establish routine"
  },
  build: {
    frequency: "2-3 sessions/week", 
    duration: "60-90 min",
    intensity: "Zone 2 with 1-2 tempo intervals (10-15 min at Zone 3)",
    notes: "Add structured intervals, increase total time slowly"
  },
  snowPrep: {
    frequency: "2 sessions/week",
    duration: "60-75 min",
    intensity: "Maintain Zone 2, reduce leg stress before snow trips",
    notes: "Recovery focus - don't add leg fatigue before snowboard days"
  }
};

const weeklySchedules = {
  foundation: {
    example: [
      { day: "Monday", activity: "Day 1: Paddling Endurance", notes: "Start the week with endurance work" },
      { day: "Tuesday", activity: "Cycling (Zone 2)", notes: "45-60 min easy spin" },
      { day: "Wednesday", activity: "Rest or Light Mobility", notes: "Recovery" },
      { day: "Thursday", activity: "Day 2: Power + Explosiveness", notes: "Fresh legs for power work" },
      { day: "Friday", activity: "Cycling (Zone 2)", notes: "45-60 min easy spin" },
      { day: "Saturday", activity: "Day 3: Shoulder Stability + Indo", notes: "Balance and stability focus" },
      { day: "Sunday", activity: "Active Recovery", notes: "Walk, stretch, foam roll" }
    ]
  },
  snowPrep: {
    example: [
      { day: "Monday", activity: "Day 1: Paddling Endurance (maintain)", notes: "Maintain paddle fitness" },
      { day: "Tuesday", activity: "Cycling (easy)", notes: "60 min Zone 2 max" },
      { day: "Wednesday", activity: "Day 3: Indo Board Snow Prep", notes: "Priority: snowboard readiness" },
      { day: "Thursday", activity: "Rest", notes: "Recovery for weekend potential" },
      { day: "Friday", activity: "Day 2: Power (reduced leg volume)", notes: "Upper body power, light legs" },
      { day: "Saturday", activity: "Snowboarding (Hood day trip)", notes: "Real snow time!" },
      { day: "Sunday", activity: "Recovery / Light Cycling", notes: "Easy spin to flush legs" }
    ]
  }
};

export default function TrainingApp() {
  const [currentView, setCurrentView] = useState('home');
  const [selectedPhase, setSelectedPhase] = useState('foundation');
  const [selectedWorkout, setSelectedWorkout] = useState(null);
  const [expandedExercise, setExpandedExercise] = useState(null);

  const getPhaseColor = (phase) => {
    const colors = {
      foundation: 'bg-blue-500',
      build: 'bg-purple-500',
      snowPrep: 'bg-cyan-500',
      maintain: 'bg-green-500'
    };
    return colors[phase] || 'bg-gray-500';
  };

  const getPhaseTextColor = (phase) => {
    const colors = {
      foundation: 'text-blue-500',
      build: 'text-purple-500',
      snowPrep: 'text-cyan-500',
      maintain: 'text-green-500'
    };
    return colors[phase] || 'text-gray-500';
  };

  const renderHome = () => (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-6 text-white">
        <h1 className="text-2xl font-bold mb-2">Multi-Sport Training</h1>
        <p className="text-slate-300 text-sm">Surf • Snowboard • Cycling</p>
        <div className="mt-4 flex items-center gap-2 text-sm">
          <Calendar className="w-4 h-4" />
          <span>Started: Nov 30, 2025</span>
        </div>
      </div>

      {/* Current Phase */}
      <div className={`${getPhaseColor(selectedPhase)} rounded-2xl p-5 text-white`}>
        <div className="flex justify-between items-start mb-3">
          <div>
            <p className="text-xs uppercase tracking-wide opacity-80">Current Phase</p>
            <h2 className="text-xl font-bold">{phases[selectedPhase].name}</h2>
          </div>
          <span className="bg-white/20 px-3 py-1 rounded-full text-sm">
            {phases[selectedPhase].weeks}
          </span>
        </div>
        <p className="text-sm opacity-90 mb-3">{phases[selectedPhase].dates}</p>
        <p className="text-sm">{phases[selectedPhase].focus}</p>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-3 gap-3">
        {Object.entries(workouts).map(([key, workout]) => (
          <button
            key={key}
            onClick={() => {
              setSelectedWorkout(key);
              setCurrentView('workout');
            }}
            className="bg-white rounded-xl p-4 shadow-sm border border-slate-100 hover:shadow-md transition-shadow"
          >
            <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${workout.color} flex items-center justify-center mb-2 mx-auto`}>
              <workout.icon className="w-5 h-5 text-white" />
            </div>
            <p className="text-xs font-medium text-slate-700 text-center leading-tight">
              {key === 'day1' ? 'Paddle' : key === 'day2' ? 'Power' : 'Balance'}
            </p>
            <p className="text-xs text-slate-400 text-center">{workout.duration}</p>
          </button>
        ))}
      </div>

      {/* Goals Section */}
      <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
        <h3 className="font-semibold text-slate-800 mb-4 flex items-center gap-2">
          <Target className="w-5 h-5 text-blue-500" />
          Primary Goals
        </h3>
        <div className="space-y-3">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
              <Waves className="w-4 h-4 text-blue-600" />
            </div>
            <div>
              <p className="font-medium text-sm text-slate-700">Paddle Endurance</p>
              <p className="text-xs text-slate-500">Maintain explosive paddling for 2+ hour sessions. Target: anterior delt endurance</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-full bg-cyan-100 flex items-center justify-center flex-shrink-0">
              <Mountain className="w-4 h-4 text-cyan-600" />
            </div>
            <div>
              <p className="font-medium text-sm text-slate-700">Snowboard Ready</p>
              <p className="text-xs text-slate-500">Peak for February trip (MT/UT), Hood day trips ongoing</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center flex-shrink-0">
              <Bike className="w-4 h-4 text-emerald-600" />
            </div>
            <div>
              <p className="font-medium text-sm text-slate-700">Cycling Integration</p>
              <p className="text-xs text-slate-500">2-3 sessions/week, 60-120 min each. Handles leg endurance.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Safety Reminder Card */}
      <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5">
        <h3 className="font-semibold text-amber-800 mb-3 flex items-center gap-2">
          <AlertTriangle className="w-5 h-5" />
          Indo Board Safety
        </h3>
        <ul className="space-y-2">
          {safetyReminders.slice(0, 3).map((reminder, i) => (
            <li key={i} className="flex items-start gap-2 text-sm text-amber-700">
              <Shield className="w-4 h-4 mt-0.5 flex-shrink-0" />
              {reminder}
            </li>
          ))}
        </ul>
        <button 
          onClick={() => setCurrentView('safety')}
          className="mt-3 text-sm text-amber-600 font-medium flex items-center gap-1"
        >
          View all safety guidelines <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );

  const renderPhases = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-slate-800">Training Phases</h2>
      </div>

      <div className="space-y-4">
        {Object.entries(phases).map(([key, phase]) => (
          <button
            key={key}
            onClick={() => setSelectedPhase(key)}
            className={`w-full text-left rounded-2xl p-5 transition-all ${
              selectedPhase === key 
                ? `${getPhaseColor(key)} text-white shadow-lg` 
                : 'bg-white border border-slate-200 hover:shadow-md'
            }`}
          >
            <div className="flex justify-between items-start mb-2">
              <h3 className="font-bold">{phase.name}</h3>
              {selectedPhase === key && (
                <span className="bg-white/20 px-2 py-1 rounded-full text-xs">Active</span>
              )}
            </div>
            <p className={`text-sm mb-2 ${selectedPhase === key ? 'opacity-90' : 'text-slate-500'}`}>
              {phase.dates} • {phase.weeks}
            </p>
            <p className={`text-sm ${selectedPhase === key ? 'opacity-80' : 'text-slate-600'}`}>
              {phase.focus}
            </p>
          </button>
        ))}
      </div>

      {/* Phase-specific cycling guidance */}
      <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
        <h3 className="font-semibold text-slate-800 mb-4 flex items-center gap-2">
          <Bike className="w-5 h-5 text-emerald-500" />
          Cycling Guidelines: {phases[selectedPhase].name}
        </h3>
        <div className="space-y-3 text-sm">
          <div className="flex justify-between">
            <span className="text-slate-500">Frequency</span>
            <span className="font-medium text-slate-700">{cyclingGuidelines[selectedPhase]?.frequency || cyclingGuidelines.snowPrep.frequency}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-500">Duration</span>
            <span className="font-medium text-slate-700">{cyclingGuidelines[selectedPhase]?.duration || cyclingGuidelines.snowPrep.duration}</span>
          </div>
          <div className="pt-2 border-t border-slate-100">
            <p className="text-slate-600">{cyclingGuidelines[selectedPhase]?.intensity || cyclingGuidelines.snowPrep.intensity}</p>
            <p className="text-slate-500 mt-2 italic">{cyclingGuidelines[selectedPhase]?.notes || cyclingGuidelines.snowPrep.notes}</p>
          </div>
        </div>
      </div>

      {/* Weekly Schedule Example */}
      <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
        <h3 className="font-semibold text-slate-800 mb-4 flex items-center gap-2">
          <Calendar className="w-5 h-5 text-blue-500" />
          Sample Week: {selectedPhase === 'snowPrep' ? 'Snow Prep Phase' : 'Foundation/Build Phase'}
        </h3>
        <div className="space-y-2">
          {(selectedPhase === 'snowPrep' ? weeklySchedules.snowPrep.example : weeklySchedules.foundation.example).map((day, i) => (
            <div key={i} className="flex items-center gap-3 py-2 border-b border-slate-50 last:border-0">
              <span className="w-12 text-xs font-medium text-slate-400">{day.day.slice(0, 3)}</span>
              <div className="flex-1">
                <p className="text-sm font-medium text-slate-700">{day.activity}</p>
                <p className="text-xs text-slate-400">{day.notes}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderWorkout = () => {
    if (!selectedWorkout) return null;
    const workout = workouts[selectedWorkout];
    const phaseWorkout = workout.phases[selectedPhase] || workout.phases.foundation;

    return (
      <div className="space-y-6">
        {/* Header */}
        <div className={`bg-gradient-to-br ${workout.color} rounded-2xl p-6 text-white`}>
          <button 
            onClick={() => setCurrentView('home')}
            className="flex items-center gap-1 text-white/80 text-sm mb-4 hover:text-white"
          >
            <ChevronLeft className="w-4 h-4" /> Back
          </button>
          <div className="flex items-center gap-3 mb-2">
            <workout.icon className="w-8 h-8" />
            <div>
              <h2 className="text-xl font-bold">{workout.title}</h2>
              <p className="text-white/80 text-sm">{phases[selectedPhase].name}</p>
            </div>
          </div>
          <div className="flex items-center gap-4 mt-4 text-sm">
            <span className="flex items-center gap-1">
              <Clock className="w-4 h-4" /> {workout.duration}
            </span>
          </div>
          <p className="mt-3 text-sm text-white/90">{workout.goal}</p>
        </div>

        {/* Indo Board Safety Warning */}
        {selectedWorkout === 'day3' && (
          <div className="bg-amber-50 border-2 border-amber-300 rounded-xl p-4">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-6 h-6 text-amber-600 flex-shrink-0" />
              <div>
                <h4 className="font-bold text-amber-800">Indo Board Safety</h4>
                <p className="text-sm text-amber-700 mt-1">
                  ⚠️ TWO FEET on board at ALL times. No single-leg stands, jumping, or spinning.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Warm-up */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
          <h3 className="font-semibold text-slate-800 mb-4 flex items-center gap-2">
            <Flame className="w-5 h-5 text-orange-500" />
            Warm-Up
          </h3>
          <div className="space-y-3">
            {phaseWorkout.warmup.map((exercise, i) => (
              <div key={i} className="flex items-start justify-between py-2 border-b border-slate-50 last:border-0">
                <div className="flex-1">
                  <p className="font-medium text-sm text-slate-700">{exercise.name}</p>
                  <p className="text-xs text-slate-500">{exercise.notes}</p>
                </div>
                <span className="text-sm text-slate-600 font-medium ml-2">{exercise.duration || exercise.reps}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Main Workout */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
          <h3 className="font-semibold text-slate-800 mb-4 flex items-center gap-2">
            <Dumbbell className="w-5 h-5 text-blue-500" />
            Main Workout
          </h3>
          <div className="space-y-3">
            {phaseWorkout.main.map((exercise, i) => (
              <div 
                key={i} 
                className="py-3 border-b border-slate-100 last:border-0"
              >
                <button
                  onClick={() => setExpandedExercise(expandedExercise === i ? null : i)}
                  className="w-full text-left"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <p className="font-medium text-slate-700">{exercise.name}</p>
                        {exercise.equipment && (
                          <span className="bg-emerald-100 text-emerald-700 text-xs px-2 py-0.5 rounded-full">
                            Indo
                          </span>
                        )}
                        {exercise.kettlebell && (
                          <span className="bg-purple-100 text-purple-700 text-xs px-2 py-0.5 rounded-full">
                            {exercise.kettlebell}
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-slate-500 mt-1">
                        {exercise.sets} × {exercise.reps} • Rest: {exercise.rest}
                      </p>
                    </div>
                    <ChevronRight className={`w-5 h-5 text-slate-400 transition-transform ${expandedExercise === i ? 'rotate-90' : ''}`} />
                  </div>
                </button>
                {expandedExercise === i && (
                  <div className="mt-3 pl-4 border-l-2 border-blue-200">
                    <p className="text-sm text-slate-600">{exercise.notes}</p>
                    {exercise.notes.includes('⚠️') && (
                      <div className="mt-2 bg-amber-50 p-2 rounded-lg">
                        <p className="text-xs text-amber-700 font-medium">Safety Reminder: Keep both feet planted at all times</p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Finisher */}
        <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-5 text-white">
          <h3 className="font-semibold mb-4 flex items-center gap-2">
            <Flame className="w-5 h-5 text-orange-400" />
            Finisher
          </h3>
          {phaseWorkout.finisher.map((exercise, i) => (
            <div key={i}>
              <p className="font-bold text-lg">{exercise.name}</p>
              <p className="text-slate-300 text-sm mt-1">{exercise.duration}</p>
              <p className="text-slate-400 text-sm mt-2">{exercise.notes}</p>
              {exercise.kettlebell && (
                <span className="inline-block mt-2 bg-purple-500/30 text-purple-200 text-xs px-2 py-1 rounded-full">
                  {exercise.kettlebell}
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    );
  };

  const renderSafety = () => (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <button 
          onClick={() => setCurrentView('home')}
          className="p-2 rounded-full bg-slate-100 hover:bg-slate-200"
        >
          <ChevronLeft className="w-5 h-5 text-slate-600" />
        </button>
        <h2 className="text-xl font-bold text-slate-800">Safety Guidelines</h2>
      </div>

      <div className="bg-red-50 border-2 border-red-200 rounded-2xl p-6">
        <h3 className="font-bold text-red-800 text-lg mb-4 flex items-center gap-2">
          <AlertTriangle className="w-6 h-6" />
          Indo Board Safety Rules
        </h3>
        <div className="space-y-4">
          {safetyReminders.map((reminder, i) => (
            <div key={i} className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-red-200 flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-red-800 font-bold text-sm">{i + 1}</span>
              </div>
              <p className="text-red-800">{reminder}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-6">
        <h3 className="font-bold text-emerald-800 mb-4 flex items-center gap-2">
          <CheckCircle className="w-6 h-6" />
          Safe Indo Board Movements
        </h3>
        <ul className="space-y-2">
          {[
            "Balance holds with both feet planted",
            "Side-to-side weight shifts",
            "Surf/snowboard stance (both feet down)",
            "Eyes-closed balance work",
            "Holding kettlebells while balanced",
            "Arm movements and reaches",
            "Torso rotations (feet stay planted)",
            "Stance transitions (smooth weight transfer)"
          ].map((item, i) => (
            <li key={i} className="flex items-center gap-2 text-sm text-emerald-700">
              <CheckCircle className="w-4 h-4 flex-shrink-0" />
              {item}
            </li>
          ))}
        </ul>
      </div>

      <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
        <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
          <Info className="w-6 h-6 text-blue-500" />
          General Training Safety
        </h3>
        <ul className="space-y-3 text-sm text-slate-600">
          <li className="flex items-start gap-2">
            <span className="text-blue-500">•</span>
            Warm up thoroughly before every session
          </li>
          <li className="flex items-start gap-2">
            <span className="text-blue-500">•</span>
            Stop if you feel sharp pain (dull muscle burn is okay)
          </li>
          <li className="flex items-start gap-2">
            <span className="text-blue-500">•</span>
            Hydrate well, especially before cycling sessions
          </li>
          <li className="flex items-start gap-2">
            <span className="text-blue-500">•</span>
            Take rest days seriously - recovery is when you improve
          </li>
          <li className="flex items-start gap-2">
            <span className="text-blue-500">•</span>
            Reduce intensity if you're snowboarding the next day
          </li>
          <li className="flex items-start gap-2">
            <span className="text-blue-500">•</span>
            Listen to your shoulders - your #1 priority is anterior delt health
          </li>
        </ul>
      </div>
    </div>
  );

  const renderExerciseGuide = () => (
    <div className="space-y-6">
      <h2 className="text-xl font-bold text-slate-800">Exercise Guide</h2>

      {/* Paddling Exercises */}
      <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
        <h3 className="font-semibold text-blue-600 mb-4 flex items-center gap-2">
          <Waves className="w-5 h-5" />
          Paddling-Specific Exercises
        </h3>
        <div className="space-y-4 text-sm">
          <div className="pb-3 border-b border-slate-100">
            <h4 className="font-bold text-slate-700">Prone Paddle Simulation</h4>
            <p className="text-slate-600 mt-1">Lie face down on floor (chest on pillow for comfort). Alternate arms in paddle stroke motion - reach forward, pull back along your side. Focus on full range of motion and engaging lats + rear delts on the pull phase. This directly mimics the paddle catch and pull.</p>
          </div>
          <div className="pb-3 border-b border-slate-100">
            <h4 className="font-bold text-slate-700">KB Front Raise Endurance</h4>
            <p className="text-slate-600 mt-1">Standing with kettlebell, raise it in front to shoulder height with straight arms, then lower with control. This targets the anterior delts - your weak point. Go lighter and higher reps to build endurance, not strength. Keep core tight, don't swing.</p>
          </div>
          <div className="pb-3 border-b border-slate-100">
            <h4 className="font-bold text-slate-700">KB High Pull</h4>
            <p className="text-slate-600 mt-1">Start with KB hanging at arm's length. Pull elbow up and back (like starting a lawnmower) until elbow is at shoulder height. This simulates the paddle catch phase where you're pulling water. Keep core stable, don't rotate excessively.</p>
          </div>
          <div>
            <h4 className="font-bold text-slate-700">Paddle Burnout (Finisher)</h4>
            <p className="text-slate-600 mt-1">Prone position, continuous alternating arm movements mimicking paddle strokes. Go until you can't maintain form, rest 30 seconds, repeat. This builds the specific endurance for 2+ hour sessions - train the exact movement pattern under fatigue.</p>
          </div>
        </div>
      </div>

      {/* Power Exercises */}
      <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
        <h3 className="font-semibold text-orange-600 mb-4 flex items-center gap-2">
          <Flame className="w-5 h-5" />
          Power & Explosiveness
        </h3>
        <div className="space-y-4 text-sm">
          <div className="pb-3 border-b border-slate-100">
            <h4 className="font-bold text-slate-700">KB Swing</h4>
            <p className="text-slate-600 mt-1">Fundamental hip hinge power. Hinge at hips, grip KB, drive hips forward explosively to swing weight to chest height. Arms are just hooks - power comes from glutes and hips. Essential for paddle pop-up power and snowboard loading.</p>
          </div>
          <div className="pb-3 border-b border-slate-100">
            <h4 className="font-bold text-slate-700">Explosive Push-Up</h4>
            <p className="text-slate-600 mt-1">Standard push-up but explode up so hands leave the ground. Land softly with slightly bent elbows. Directly translates to paddle pop-up explosiveness. If too hard, do from knees or against elevated surface first.</p>
          </div>
          <div className="pb-3 border-b border-slate-100">
            <h4 className="font-bold text-slate-700">Skater Bounds</h4>
            <p className="text-slate-600 mt-1">Lateral jump from one foot to the other, landing in a slight squat. Mimics snowboard edge-to-edge transitions. Focus on sticking the landing - control is more important than distance. Keep chest up, absorb impact with leg muscles.</p>
          </div>
          <div>
            <h4 className="font-bold text-slate-700">KB Goblet Squat + Press (Thruster)</h4>
            <p className="text-slate-600 mt-1">Squat holding KB at chest, then as you stand, press overhead in one fluid motion. Builds full-body power transfer from legs through core to arms - exactly what you need for both paddle pop-ups and snowboard loading.</p>
          </div>
        </div>
      </div>

      {/* Indo Board Exercises */}
      <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
        <h3 className="font-semibold text-emerald-600 mb-4 flex items-center gap-2">
          <Mountain className="w-5 h-5" />
          Indo Board Exercises
        </h3>
        <div className="bg-amber-50 p-3 rounded-lg mb-4">
          <p className="text-amber-800 text-xs font-medium">⚠️ Remember: TWO FEET on board at ALL times for all exercises</p>
        </div>
        <div className="space-y-4 text-sm">
          <div className="pb-3 border-b border-slate-100">
            <h4 className="font-bold text-slate-700">Basic Balance Hold</h4>
            <p className="text-slate-600 mt-1">Stand centered on board, feet shoulder-width apart, knees slightly bent. Hold balance as long as possible without touching down. Focus on making micro-adjustments with ankles and hips, not big arm movements.</p>
          </div>
          <div className="pb-3 border-b border-slate-100">
            <h4 className="font-bold text-slate-700">Weight Shift Side-to-Side</h4>
            <p className="text-slate-600 mt-1">While balanced, deliberately shift weight to left (board tilts left), return to center, shift right. Keep both feet planted. This mimics snowboard edge control. Move slowly and deliberately - control over speed.</p>
          </div>
          <div className="pb-3 border-b border-slate-100">
            <h4 className="font-bold text-slate-700">Snowboard Carve Simulation</h4>
            <p className="text-slate-600 mt-1">In your snowboard stance (regular or goofy), shift weight heel-to-toe as if carving turns. Both feet stay planted. Arms move naturally for balance like they would on snow. This is your primary snowboard prep exercise.</p>
          </div>
          <div className="pb-3 border-b border-slate-100">
            <h4 className="font-bold text-slate-700">Eyes Closed Balance</h4>
            <p className="text-slate-600 mt-1">Once stable, close eyes and maintain balance. This removes visual cues and forces proprioceptive development. Start with 5-10 seconds and build up. Advanced: do this in snowboard stance.</p>
          </div>
          <div>
            <h4 className="font-bold text-slate-700">KB Hold While Balanced</h4>
            <p className="text-slate-600 mt-1">Hold 10kg KB at chest (goblet position) while maintaining balance. The added weight challenges your core stability and mimics the loaded feeling of absorbing terrain. Can progress to KB press while balanced.</p>
          </div>
        </div>
      </div>

      {/* Shoulder Health */}
      <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
        <h3 className="font-semibold text-purple-600 mb-4 flex items-center gap-2">
          <Shield className="w-5 h-5" />
          Shoulder Stability & Health
        </h3>
        <div className="space-y-4 text-sm">
          <div className="pb-3 border-b border-slate-100">
            <h4 className="font-bold text-slate-700">Turkish Get-Up</h4>
            <p className="text-slate-600 mt-1">The gold standard for shoulder stability. Start lying down, KB pressed up. Stand up while keeping KB overhead and stable. Reverse to return. Every position challenges shoulder stability differently. Go slow - it's not about speed.</p>
          </div>
          <div className="pb-3 border-b border-slate-100">
            <h4 className="font-bold text-slate-700">KB Windmill</h4>
            <p className="text-slate-600 mt-1">KB pressed overhead, feet wide, rotate and hinge to touch opposite foot while keeping KB stable overhead. Combines shoulder stability with hip mobility. Keep eyes on KB throughout. Go light until form is solid.</p>
          </div>
          <div className="pb-3 border-b border-slate-100">
            <h4 className="font-bold text-slate-700">Face Pulls</h4>
            <p className="text-slate-600 mt-1">Use band or cable (or towel around post). Pull toward face with elbows high, externally rotating at end position. Directly counters the internal rotation stress from paddling. Essential for shoulder health - do these frequently.</p>
          </div>
          <div>
            <h4 className="font-bold text-slate-700">Prone Y-T-W Raises</h4>
            <p className="text-slate-600 mt-1">Lie face down, make Y shape (thumbs up, arms overhead), T shape (arms to sides), W shape (elbows bent, squeeze shoulder blades). Activates all rotator cuff muscles and scapular stabilizers. Do these in every warm-up.</p>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-lg mx-auto pb-24 p-4">
        {currentView === 'home' && renderHome()}
        {currentView === 'phases' && renderPhases()}
        {currentView === 'workout' && renderWorkout()}
        {currentView === 'safety' && renderSafety()}
        {currentView === 'guide' && renderExerciseGuide()}
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 px-4 py-3">
        <div className="max-w-lg mx-auto flex justify-around">
          <button 
            onClick={() => { setCurrentView('home'); setSelectedWorkout(null); }}
            className={`flex flex-col items-center gap-1 ${currentView === 'home' ? 'text-blue-600' : 'text-slate-400'}`}
          >
            <Home className="w-6 h-6" />
            <span className="text-xs">Home</span>
          </button>
          <button 
            onClick={() => setCurrentView('phases')}
            className={`flex flex-col items-center gap-1 ${currentView === 'phases' ? 'text-blue-600' : 'text-slate-400'}`}
          >
            <Calendar className="w-6 h-6" />
            <span className="text-xs">Phases</span>
          </button>
          <button 
            onClick={() => setCurrentView('guide')}
            className={`flex flex-col items-center gap-1 ${currentView === 'guide' ? 'text-blue-600' : 'text-slate-400'}`}
          >
            <BookOpen className="w-6 h-6" />
            <span className="text-xs">Guide</span>
          </button>
          <button 
            onClick={() => setCurrentView('safety')}
            className={`flex flex-col items-center gap-1 ${currentView === 'safety' ? 'text-blue-600' : 'text-slate-400'}`}
          >
            <Shield className="w-6 h-6" />
            <span className="text-xs">Safety</span>
          </button>
        </div>
      </div>
    </div>
  );
}

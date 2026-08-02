/* ============================================================
   AutiBloom — response bank
   Runs entirely on-device. No network calls, no API keys,
   nothing to pay for, nothing that can go down mid-demo.
   Each topic has: a steady, low-drama opening line, 2-4 concrete
   suggestions with a sensory-friendly angle, and a grounding note.
   ============================================================ */

const AutiBloomResponses = (() => {

  const TOPICS = {
    feeding: {
      title: 'Feeding',
      lines: [
        "Feeding cues can be subtle or loud — both are valid. A few things that help:",
        "• Root/hand-to-mouth = early hunger. Crying is a late cue, not the first one.",
        "• Breastfeeding: find a supported position with pillows under your arms; dim, soft lighting and calming white noise can make the sensory load easier to sit through.",
        "• Bottle feeding: a slow-flow nipple and pacing (pause every 5–10 sucks) reduces overwhelm for baby, and having bottles pre-made removes a decision for you.",
        "• Starting solids (~6 months): one ingredient at a time; soft non-slip bowls and letting baby touch the food makes the mess part of the plan, not a failure of it.",
        "• If you're touch-averse some days, a bottle prop or paced-feeding position that limits skin contact is a legitimate choice, not a failure."
      ],
      steps: [
        "Watch for early hunger cues (rooting, hand-to-mouth)",
        "Move to your predictable feeding spot",
        "Reduce noise/light if you're feeling overloaded",
        "Start the feed",
        "Note the time — it helps spot patterns"
      ]
    },
    sleep: {
      title: 'Sleep',
      lines: [
        "Sleep is one of the hardest sensory negotiations in early parenting. Some anchors:",
        "• A consistent 'shape' to bedtime (same 3 steps, same order) matters more than the exact time. Watch for baby's sleep cues — yawning, eye-rubbing, fussiness — rather than the clock alone.",
        "• Blackout curtains + a white-noise machine reduce two variables at once — light and sound — instead of fighting each separately. A sleep sack instead of loose blankets is one less variable to manage.",
        "• If you're touched-out by bedtime, a swaddle or sleep sack can reduce the amount of physical soothing your body needs to provide.",
        "• Your sleep matters too — a weighted blanket, earplugs, or your own white noise are fair tools, not indulgences. It's okay to trade a 'perfect' bedtime routine for one that costs you less energy."
      ],
      steps: [
        "Start the same wind-down sequence (dim lights, book, song)",
        "Keep the steps in the same order every night",
        "Blackout curtains + white noise on",
        "Place baby down drowsy but awake",
        "Note any wake-ups, if that's useful to you"
      ]
    },
    diaper: {
      title: 'Diaper changes',
      lines: [
        "Diaper changes are fast, physical, and repetitive — a common friction point. A few adjustments:",
        "• A visual mat or mobile above the changing area gives baby something to focus on, which often reduces squirming and shortens the task.",
        "• Narrating each step in the same short phrases ('wipe, close, snap') turns it into a predictable routine rather than an improvised one each time.",
        "• If the smell or texture is a hard stop for you, scent-free wipes and a small dab of balm under your nose are both fair accommodations."
      ],
      steps: [
        "Gather wipes and a fresh diaper before starting",
        "Lay baby on the mat with a visual focus item",
        "Narrate each step: wipe, close, snap",
        "Wash your hands",
        "Note anything unusual (rash, colour) for the next checkup"
      ]
    },
    crying: {
      title: 'Crying',
      lines: [
        "Crying is loud, unpredictable, and can be genuinely dysregulating to hear — that reaction is real, not weakness.",
        "• Check the basics first, quickly and in the same order each time: hungry, wet, tired, too hot/cold, overstimulated.",
        "• If the sound itself is the hard part, it's okay to place baby safely in the crib for 60 seconds while you put in earplugs or step to the doorway to steady your own breathing.",
        "• Rhythmic motion (gentle bounce, car ride, white noise) works because it's predictable, not because it's magic — lean on whichever repeatable pattern is easiest on your body.",
      ],
      steps: [
        "Check: hungry?",
        "Check: wet or dirty diaper?",
        "Check: tired?",
        "Check: too hot or cold?",
        "Check: overstimulated?",
        "Still crying? Try rhythmic motion or white noise"
      ]
    },
    routine: {
      title: 'Daily routine',
      lines: [
        "A visual schedule takes the guesswork out of 'what happens next' — for baby, and for you on low-spoon days.",
        "• Try a simple loop: Wake → Feed → Play → Nap, repeated instead of a rigid clock. Babies (and routines) drift, and that's normal.",
        "• Keep one 'anchor' constant each day (same first activity, same last activity) even if the middle is messy.",
        "• Write the day's shape somewhere visible before it starts — a whiteboard or note — so you're not holding the whole sequence in working memory."
      ],
      steps: [
        "Wake",
        "Feed",
        "Play / sensory time",
        "Nap",
        "Repeat the loop"
      ]
    },
    play: {
      title: 'Play & sensory time',
      lines: [
        "Play doesn't need to be Pinterest-elaborate — predictable, low-prep options count fully:",
        "• High-contrast black-and-white cards or toys are easy on an overstimulated room and genuinely engaging for young infants.",
        "• Follow baby's sensory preference, not a generic milestone chart — some babies want quiet tummy time, others want movement and sound.",
        "• Parallel play (you doing a calm task nearby, baby nearby) is still connection. It doesn't have to be face-to-face to count."
      ],
      steps: [
        "Pick one low-prep option (cards, tummy time, movement)",
        "Set up in a low-stimulation space",
        "Follow baby's cues, not the clock",
        "Stop when either of you is done — no fixed duration needed"
      ]
    },
    emergency: {
      title: 'Emergency',
      danger: true,
      lines: [
        "If this is a medical emergency, please call your local emergency number right now (911 in the US, 999 in the UK, 112 in the EU) or go to the nearest emergency room.",
        "This assistant is not a medical device and cannot assess an emergency. Trust your instinct — if something feels seriously wrong, treat it as urgent.",
        "For non-emergency concerns that are still worrying you, your pediatrician's after-hours line is the right next call."
      ]
    },
    overload: {
      title: 'Sensory overload (for you)',
      lines: [
        "If you're overloaded right now: that's a real, physiological state, not something to push through on willpower.",
        "• Overload isn't a parenting failure. Naming it and stepping back briefly is a regulation skill, not a shortcut."
      ],
      steps: [
        "Confirm baby is safe (crib, floor, or car seat)",
        "Step to another room or doorway for 60 seconds",
        "Follow the breathing bloom on your dashboard (in, hold, out, rest)",
        "Return when you're ready — there's no time limit"
      ]
    },
    checkin: {
      title: 'How are you doing right now?',
      isCheckin: true,
      lines: [
        "This one's about you, not the baby. No wrong answer — just notice where you're at."
      ]
    },
    crisis: {
      title: 'You matter here too',
      danger: true,
      lines: [
        "It sounds like things are very hard right now. Please reach out to one of these right away — you don't have to carry this alone:",
        "📞 988 Suicide & Crisis Lifeline (US) — call or text 988, available 24/7",
        "📞 Crisis Text Line — text HOME to 741741",
        "📞 Postpartum Support International — 1-800-944-4773",
        "📞 National Parent Helpline — 1-855-427-2736",
        "If you or someone else is in immediate danger, please call your local emergency number (911 in the US, 999 in the UK, 112 in the EU) right now.",
        "This app can't provide crisis support — these are real people trained to help with exactly this."
      ]
    }
  };

  // Sample daily schedules by age, shown alongside the routine topic.
  const SCHEDULES = {
    newborn: {
      label: 'Sample newborn schedule (0–3 months)',
      items: [
        '7:00 AM — Wake & feed',
        '8:30 AM — Wake window & tummy time',
        '9:30 AM — Nap',
        '11:00 AM — Feed',
        '12:30 PM — Wake window & play',
        '1:30 PM — Nap',
        '3:00 PM — Feed',
        '4:30 PM — Wake window & play',
        '5:30 PM — Cat nap',
        '7:00 PM — Feed & bedtime routine',
        '8:00 PM — Sleep',
      ]
    },
    infant: {
      label: 'Sample infant schedule (3–6 months)',
      items: [
        '7:00 AM — Wake & feed',
        '8:00 AM — Play & tummy time',
        '9:30 AM — Morning nap',
        '11:00 AM — Feed',
        '12:00 PM — Play & practice skills',
        '1:30 PM — Afternoon nap',
        '3:30 PM — Feed',
        '4:30 PM — Play & outdoor time',
        '6:00 PM — Bath & bedtime routine',
        '7:00 PM — Feed',
        '7:30 PM — Sleep',
      ]
    }
  };

  function getScheduleForAge(ageInMonths) {
    const n = Number(ageInMonths);
    if (Number.isNaN(n)) return null;
    if (n <= 3) return SCHEDULES.newborn;
    if (n <= 6) return SCHEDULES.infant;
    return null; // no canned schedule past 6 months — routines vary too much to be prescriptive
  }

  const MOOD_RESPONSES = {
    overwhelmed: "That's a real, physiological state — not a failure of patience. If baby is safe, it's okay to put them down for 60 seconds and step away. Try the breathing bloom on your dashboard, or open the 'I'm overloaded' topic for a short grounding checklist.",
    touched_out: "Touch-aversion after a lot of physical contact is common and valid. Where possible, hand off a physical task (diaper, holding) for a bit, or use tools that reduce contact — a bottle prop, a carrier that limits skin contact, or simply a few minutes of no-touch time once baby is safe.",
    okay: "Good to hear. This is a fine moment to do something proactive for later — jot a quick note in your routine, or just rest while things are steady.",
    good: "That's worth noting, genuinely. Regulation isn't constant — a good stretch is a good stretch. No action needed, just acknowledging it.",
    exhausted: "Exhaustion compounds everything else here. If there's any way to trade a 'complete' task for a 'good enough' one right now — skipping a step, asking for help, lowering the bar — this is the moment to do that.",
  };

  const MOOD_LABELS = {
    overwhelmed: '😣 Overwhelmed',
    touched_out: '🤚 Touched-out',
    okay: '😐 Okay',
    good: '🙂 Good',
    exhausted: '😴 Exhausted',
  };

  const KEYWORD_MAP = [
    [/feed|bottle|breast|milk|hungry|latch/i, 'feeding'],
    [/sleep|nap|bedtime|wake|night/i, 'sleep'],
    [/diaper|nappy|poop|pee|wet|change/i, 'diaper'],
    [/cry|crying|screaming|fussy|fuss/i, 'crying'],
    [/routine|schedule|plan|day\b/i, 'routine'],
    [/play|toy|tummy time|sensory/i, 'play'],
    [/emergency|911|help now|choking|not breathing|blue|fever/i, 'emergency'],
    [/overload|overwhelmed|meltdown|shut ?down|touched out|can'?t cope/i, 'overload'],
  ];

  const FALLBACKS = [
    "I don't have a specific answer for that yet — but I can help with feeding, sleep, diaper changes, crying, daily routine, play, or if you're feeling overloaded yourself. Tap a button below, or tell me a bit more.",
    "That's outside what I can speak to directly. If you're not sure where to start, try one of the quick topics below — feeding, sleep, or routine are common starting points.",
  ];

  function getTopic(key) {
    return TOPICS[key] || null;
  }

  const CRISIS_PATTERNS = [
    /\bsuicid/i,
    /kill myself/i,
    /hurt myself/i,
    /harm myself/i,
    /self[- ]harm/i,
    /want to die/i,
    /don'?t want to (be here|live)/i,
    /end (my|it) all/i,
    /can'?t (go on|do this anymore)/i,
  ];

  function detectCrisis(text) {
    const lower = (text || '').trim();
    if (!lower) return false;
    return CRISIS_PATTERNS.some((p) => p.test(lower));
  }

  function matchFreeText(text) {
    const lower = (text || '').trim();
    if (!lower) return null;
    if (detectCrisis(lower)) return { key: 'crisis', topic: TOPICS.crisis };
    for (const [pattern, key] of KEYWORD_MAP) {
      if (pattern.test(lower)) return { key, topic: TOPICS[key] };
    }
    return null;
  }

  function randomFallback() {
    return FALLBACKS[Math.floor(Math.random() * FALLBACKS.length)];
  }

  function getMoodResponse(mood) {
    return MOOD_RESPONSES[mood] || null;
  }

  return { TOPICS, MOOD_LABELS, getTopic, matchFreeText, randomFallback, getMoodResponse, getScheduleForAge, detectCrisis };
})();

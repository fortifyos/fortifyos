(function () {
  "use strict";

  var VERSION = "4.0-prerequisite-pathway";
  var VERIFIED_ON = "2026-12-03";
  var MASTERY_PERCENT = 90;

  function range(first, last) {
    var values = [];
    for (var value = first; value <= last; value += 1) values.push(value);
    return values;
  }

  function pool() {
    var values = Array.prototype.concat.apply([], arguments);
    return Array.from(new Set(values));
  }

  function makeLesson(id, number, title, stage, description, reference, model, visual, blocks, questionIds) {
    return {
      id: id,
      n: number,
      title: title,
      stage: stage,
      desc: description,
      ref: reference,
      model: model,
      visual: visual,
      blocks: blocks,
      questionIds: pool(questionIds),
      checkpointSize: 10,
      mastery: MASTERY_PERCENT,
      prerequisites: []
    };
  }

  var electricalQuestions = pool([13, 49, 50], range(83, 94));
  var meterQuestions = [4, 5, 6, 15, 18, 47, 48, 51, 52, 186, 187];
  var detectionQuestions = [9, 70, 173, 178, 180, 181];
  var deviceQuestions = [8, 9, 70, 157, 158, 160, 178, 179, 180, 181];
  var conventionalQuestions = [1, 53, 56, 144, 156];
  var addressableQuestions = [7, 11, 55, 57, 62, 145, 183];
  var circuitQuestions = [1, 7, 8, 53, 54, 55, 56, 58, 182, 183];
  var supervisionQuestions = [1, 53, 56, 58, 144, 156];
  var signalQuestions = [16, 17, 28, 61, 62, 126, 127, 128, 141, 176, 177];
  var faultQuestions = [18, 19, 23, 24, 26, 48, 59, 60, 63, 64, 136, 137, 138, 189, 190, 191, 194, 195];
  var moduleQuestions = [11, 57, 78, 122, 128];
  var batteryQuestions = pool([12, 28, 71, 73, 74], range(105, 112), [133, 134, 135, 163]);
  var dropQuestions = pool([72, 75], range(95, 104));
  var communicationQuestions = [20, 22, 131, 132, 159, 160, 185];
  var codeQuestions = pool([2, 82], range(65, 68), range(146, 151), [154]);
  var installationQuestions = [3, 10, 11, 14, 15, 79, 152, 153, 154, 155];
  var maintenanceQuestions = pool([20, 21, 22, 25, 27, 63, 65, 69, 74, 80, 81], range(121, 125), range(129, 132), range(139, 143), [145, 188, 192, 193]);
  var drawingQuestions = [29, 30, 76, 77, 78, 79, 184];
  var submittalQuestions = [29, 30, 71, 72, 75, 77, 78, 79, 184];
  var troubleshootingQuestions = pool([18, 19, 23, 24, 26, 80], range(59, 64), [122, 132, 136, 137, 138, 142, 194, 195]);

  var curriculum = [
    makeLesson(
      "electric", "01", "Voltage, current, resistance & the complete circuit", "Electrical foundations",
      "Start with no assumed electrical knowledge: what the three quantities mean and why current needs a complete path.",
      "Electrical fundamentals · Ugly's Electrical References (2020) · NYS Modules 2 and 5",
      "Simplified model: ideal low-voltage DC sources and resistive loads. Real fire alarm electronics have supervised thresholds, polarity rules and manufacturer limits.",
      ["Voltage: electrical push", "Current: charge flow", "Resistance: opposition"],
      [
        ["Voltage", "Voltage is electrical potential difference measured between two points in volts. A source can show voltage even when an open circuit prevents sustained current."],
        ["Current", "Current is charge flow measured in amperes. It requires a complete conductive path. Current is not used up; connected loads convert electrical energy into heat, light, sound or motion."],
        ["Resistance", "Resistance opposes current and is measured in ohms. Conductors, terminals and loads all contribute. Loose or corroded connections can add unwanted resistance."],
        ["Complete circuit", "Trace from the source through the load and back to the source. An open breaks that path; a short creates an unintended low-resistance path. Observe DC polarity whenever the equipment requires it."]
      ],
      [51, 189, 190]
    ),
    makeLesson(
      "ohms-law", "02", "Ohm's Law, power & unit conversions", "Electrical foundations",
      "Use formulas only after understanding the quantities, then check units and whether the answer is physically reasonable.",
      "Electrical fundamentals · Ugly's Electrical References (2020) · NYS Module 2",
      "Simplified model: steady DC and ideal resistive loads. Electronic notification appliances do not behave as perfect fixed resistors.",
      ["V = I × R", "P = V × I", "Convert units first"],
      [
        ["Ohm's Law", "V = I × R, I = V ÷ R and R = V ÷ I. Write the known values with units before choosing the form of the equation."],
        ["Power", "Power is the rate of energy use. For a DC training example, P = V × I. A 24 V load drawing 0.20 A uses 4.8 W."],
        ["Prefixes", "1 A = 1,000 mA; 1 kΩ = 1,000 Ω. Convert milliamperes and kilohms before mixing them in an equation, then convert the result back if useful."],
        ["Reasonableness check", "At a fixed voltage, more resistance produces less current. If a computed answer violates that relationship, inspect the units and arithmetic before proceeding."]
      ],
      electricalQuestions
    ),
    makeLesson(
      "series-parallel", "03", "Series and parallel circuits", "Electrical foundations",
      "Understand current paths before studying supervised fire alarm circuits, battery strings and distributed loads.",
      "Electrical fundamentals · Ugly's Electrical References (2020) · NYS Module 2",
      "Simplified model: ideal, matched components. Listed equipment determines whether series or parallel connections are permitted.",
      ["Series: one path", "Parallel: branches", "Trace source to return"],
      [
        ["Series circuits", "Series components share one current path. Current is the same through each component, resistances add, and source voltage divides across the components."],
        ["Parallel circuits", "Parallel branches share the same two electrical nodes. Voltage is the same across each branch, while total current is the sum of branch currents."],
        ["Equivalent resistance", "Series resistance adds directly. Parallel equivalent resistance is lower than the smallest branch resistance. Use reciprocal calculations only after drawing the branches correctly."],
        ["Field connection", "Two matched 12 V batteries in series form a nominal 24 V bank while retaining the same ampere-hour rating. Never improvise a battery or appliance connection outside the listed instructions."]
      ],
      [12, 71, 133]
    ),
    makeLesson(
      "meters-safety", "04", "Multimeter operation & electrical safety", "Electrical foundations",
      "Choose the correct function, jacks and connection method without turning the meter into a fault path.",
      "NYS Modules 2 and 5 · meter manufacturer instructions · applicable electrical safety procedures",
      "Training measurements assume authorized low-voltage circuits. Energized work, shock boundaries, PPE and qualifications require the employer's electrical safety program.",
      ["Voltage: parallel", "Current: series", "Resistance: de-energized"],
      [
        ["Before measuring", "Inspect the meter, leads and fuses; confirm ratings; select the function and range; place the lead in the correct jack; and prove the instrument as required by the work procedure."],
        ["Voltage", "Measure potential difference in parallel between two points. Begin on a suitable range and maintain control of the probes."],
        ["Current", "An ordinary meter in current mode becomes part of the circuit in series. Never place a current input directly across a voltage source."],
        ["Resistance and continuity", "De-energize, isolate and verify the circuit before using resistance or continuity mode. If the task exceeds your training or authorization, stop and obtain qualified assistance."]
      ],
      meterQuestions
    ),
    makeLesson(
      "fire-science", "05", "Fire behavior & detection principles", "Fire alarm foundations",
      "Connect the products of combustion to the sensing technology intended to detect them.",
      "NFPA 72 (2022) Ch. 17 navigation · NYS Modules 3 and 4 · listed manufacturer instructions",
      "Simplified model: detector response is described conceptually. Actual response depends on fire signature, airflow, environment, listing, spacing and installation.",
      ["Fire produces signatures", "Sensor recognizes a signature", "Panel interprets the signal"],
      [
        ["Fire signatures", "Developing fires can produce smoke aerosols, heat, flame radiation and gases at different rates. No single detector technology is best for every hazard."],
        ["Smoke detection", "Photoelectric spot detectors commonly sense light scattered by smoke. Projected-beam detectors typically monitor obscuration across a path. Air-sampling systems actively transport air to a sensing chamber."],
        ["Heat and flame", "Fixed-temperature and rate-of-rise heat detection respond to thermal conditions. Flame detectors respond to selected radiant-energy bands and require application-specific evaluation."],
        ["Application", "Select and place detection using the approved design, the governing code edition, environmental conditions and listed instructions. A duct detector is not automatically a substitute for open-area detection."]
      ],
      detectionQuestions
    ),
    makeLesson(
      "devices", "06", "Fire alarm components and their functions", "Fire alarm foundations",
      "Identify the control unit, initiating devices, notification appliances, power sources, modules and annunciation.",
      "NFPA 72 (2022) Ch. 3, 10, 17 and 18 navigation · NYS Modules 2 through 4",
      "Functional overview only: compatible equipment, permitted combinations and terminal behavior come from the system listing and approved documents.",
      ["Inputs report conditions", "Control unit applies logic", "Outputs notify or control"],
      [
        ["Control equipment", "The fire alarm control unit receives inputs, evaluates programmed logic, controls outputs, supervises pathways and power, displays status and records events."],
        ["Initiating devices", "Smoke and heat detectors, manual boxes, waterflow switches and supervisory switches provide inputs. Know whether each condition should be alarm, supervisory or another configured signal."],
        ["Notification appliances", "Horns, speakers and visible appliances communicate to occupants. Appliance compatibility, synchronization, circuit loading and placement must match the approved design."],
        ["Supporting equipment", "Power supplies, annunciators, isolators, monitor modules, control modules and relays extend the system. Their purpose does not override listing or installation instructions."]
      ],
      deviceQuestions
    ),
    makeLesson(
      "conventional", "07", "Conventional fire alarm systems", "Fire alarm foundations",
      "Learn how a control unit interprets a zone and why the end-of-line device belongs at the electrically last point.",
      "NFPA 72 (2022) Ch. 10 and 12 navigation · NYS Modules 2 and 4",
      "Simplified model: a normally open, two-wire, EOL-supervised IDC. Actual panel thresholds and alarm/trouble behavior vary by listed equipment.",
      ["Zone reports a condition", "EOL proves the field path", "Location detail is limited"],
      [
        ["Zones", "A conventional initiating device circuit groups field devices into a zone. The panel generally identifies the affected zone rather than an individual detector address."],
        ["Normal state", "In the training model, the panel sees the expected end-of-line resistance through the entire field path. Placing the EOL at the panel would not supervise the field wiring beyond it."],
        ["Alarm and trouble", "A device operation changes the circuit into an alarm-range condition; an open commonly produces trouble. A wiring short can resemble an alarm contact in a simple model, so listed panel behavior controls."],
        ["Field method", "Use the zone schedule, drawings and measured conditions to divide the circuit and locate a fault. Restore all devices, EOL placement and supervision after testing."]
      ],
      conventionalQuestions
    ),
    makeLesson(
      "addressable", "08", "Addressable fire alarm systems", "Fire alarm foundations",
      "Follow the signaling line circuit from the panel to individually identified devices and modules.",
      "NFPA 72 (2022) Ch. 10, 12 and 23 navigation · NYS Modules 2 and 4",
      "Simplified architecture: one control unit and one SLC loop. Protocol, topology, isolation and device capacity are manufacturer-specific.",
      ["SLC carries data", "Each point has an identity", "Programming links cause to effect"],
      [
        ["Addressed points", "An addressable system can identify an individual detector or module. The address, programmed label and physical location must agree with the approved records."],
        ["SLC operation", "The SLC carries communications and may also provide operating power. Allowed topology, device count, conductor properties and branch arrangements depend on the listed system."],
        ["Modules and isolators", "Monitor modules supervise external contacts; control modules operate listed output circuits; isolators can limit the effect of certain faults when installed as designed."],
        ["Troubleshooting", "Correlate panel messages, event history, device LEDs, drawings and listed diagnostics. Never assume devices from different protocols are compatible because their terminals fit."]
      ],
      addressableQuestions
    ),
    makeLesson(
      "circuits", "09", "IDC, NAC and SLC circuits", "Fire alarm foundations",
      "Separate input, notification and data-path purposes before tracing conductors or interpreting a panel message.",
      "NFPA 72 (2022) Ch. 12, 17, 18 and 23 navigation · NFPA 70 (2020) Art. 760",
      "Circuit labels describe functions, not universal wiring diagrams. Class/pathway performance, polarity and fault response depend on design and listing.",
      ["IDC: conventional inputs", "NAC: notification power", "SLC: addressable data"],
      [
        ["IDC", "An initiating device circuit carries signals from conventional initiating devices. Supervision commonly uses an end-of-line device at the electrically last point."],
        ["NAC", "A notification appliance circuit supplies and supervises compatible horns, strobes or other appliances. Calculate current and voltage at the appliances and observe polarity and synchronization requirements."],
        ["SLC", "A signaling line circuit communicates with addressable devices and modules. Follow the approved topology and isolation strategy."],
        ["Do not generalize", "Terminal names, EOL values, allowable branches, conductor limits and fault indications are equipment-specific. Use drawings and listed instructions before moving conductors."]
      ],
      circuitQuestions
    ),
    makeLesson(
      "supervision", "10", "EOL resistors, supervision & pathway classes", "Fire alarm foundations",
      "Understand what the panel is proving continuously and how a single fault changes pathway performance.",
      "NFPA 72 (2022) Ch. 10 and 12 navigation · equipment instructions",
      "Simplified supervision model: discrete normal, alarm, open and short resistance ranges. Real panels use listed thresholds and may supervise data, power and integrity differently.",
      ["Expected state", "Fault changes the state", "Panel annunciates the result"],
      [
        ["Supervision", "Supervision is continuous monitoring for integrity or off-normal conditions. The normal electrical value proves more than device power; it proves the intended field path within the listed design."],
        ["End-of-line placement", "Place the listed EOL component where the drawings and instructions require, normally at the electrically last field point in a conventional branch. Its value and wattage are not interchangeable guesses."],
        ["Pathway performance", "Class designations describe required performance under specified faults. They do not mean a particular cable type or guarantee identical behavior for every open, short or ground."],
        ["Interpret carefully", "Record the exact panel indication before testing. A meter reading is evidence, not a complete diagnosis; compare it with the circuit model, field documentation and listed thresholds."]
      ],
      supervisionQuestions
    ),
    makeLesson(
      "signals", "11", "Alarm, supervisory and trouble conditions", "Operation & diagnosis",
      "Classify the condition first, then follow the required response, investigation and restoration process.",
      "NFPA 72 (2022) Ch. 3, 10 and 17 navigation · approved sequence of operations",
      "Examples are typical, not universal programming. The approved sequence and listed system determine the actual signal and required outputs.",
      ["Alarm: fire condition", "Supervisory: off-normal protection system", "Trouble: system fault"],
      [
        ["Alarm", "An alarm signal indicates a fire alarm condition, such as an operated manual box or sustained sprinkler waterflow input. Required notification and interfaces follow the approved sequence."],
        ["Supervisory", "A supervisory signal indicates an off-normal condition in another fire protection system, such as a sprinkler control valve leaving its normal position."],
        ["Trouble", "A trouble signal indicates a fault affecting the fire alarm system, such as loss of primary power, an open supervised path or loss of communications."],
        ["Controls", "Acknowledge, silence and reset have different purposes. Never reset before recording and investigating the condition, and never assume silence restores an impaired function."]
      ],
      signalQuestions
    ),
    makeLesson(
      "faults", "12", "Opens, shorts, grounds & high resistance", "Operation & diagnosis",
      "Translate electrical fault types into panel symptoms and a safe, repeatable isolation plan.",
      "NYS Modules 2 and 5 · NFPA 72 (2022) Ch. 10, 12 and 14 navigation",
      "Simplified fault diagrams isolate one fault at a time. Real systems can have intermittent, multiple or electronic faults and require manufacturer diagnostics.",
      ["Read exact symptom", "Narrow the affected path", "Test, repair, restore"],
      [
        ["Fault types", "An open interrupts the intended path; a short creates an unintended low-resistance path; a ground fault creates an unintended path to ground; corrosion can add high resistance and voltage drop."],
        ["Start with evidence", "Read the full panel message, record time and point, review history and drawings, and ask what work or environmental change preceded the fault."],
        ["Divide and isolate", "Coordinate authorized testing, then divide the affected pathway at documented points. Compare measurements with the expected circuit instead of replacing devices at random."],
        ["Close the work", "Correct the cause, reconnect every conductor, remove test bypasses, retest affected functions and interfaces, confirm normal monitoring, notify required parties and document the result."]
      ],
      faultQuestions
    ),
    makeLesson(
      "modules-relays", "13", "Relays, monitor modules & control modules", "Operation & diagnosis",
      "Read contact states and input/output responsibilities before working on an interface.",
      "NFPA 72 (2022) Ch. 10, 12 and 21 navigation · approved sequence · listed instructions",
      "Simplified relay model: dry Form C contacts shown in the de-energized state. Actual modules can supervise circuits and have voltage/current limitations.",
      ["Monitor module: input", "Control module: supervised output", "Relay: isolated contacts"],
      [
        ["Relay contacts", "Common, normally open and normally closed describe the de-energized state unless the documentation says otherwise. Verify the drawing and meter state before assuming fail-safe behavior."],
        ["Monitor modules", "A monitor module brings a listed external contact or conventional input into an addressable system. The external circuit may require its own EOL and supervision."],
        ["Control modules", "A control module commands a listed output or supervised circuit. Observe source, polarity, EOL, current and compatibility requirements."],
        ["Interfaces", "Use the approved sequence to verify both input and required output. Coordinate with elevator, HVAC, door and suppression trades; do not change life-safety logic without authorization."]
      ],
      moduleQuestions
    ),
    makeLesson(
      "power", "14", "Power supplies and battery calculations", "Operation & diagnosis",
      "Separate operating current, battery capacity and series-bank voltage before selecting equipment.",
      "NFPA 72 (2022) Ch. 10 navigation · Ugly's Electrical References (2020) · listed power-supply instructions",
      "Simplified sizing examples use stated standby/alarm durations and adjustment factors. Use the governing edition, approved design and listed capacity tables for real work.",
      ["Primary power", "Secondary power", "Ah = A × hours"],
      [
        ["Sources", "The system normally uses a primary source and a secondary source. Loss of primary power is a trouble condition even when batteries carry the load."],
        ["Ampere-hours", "Base capacity equals standby current × standby hours plus alarm current × alarm hours. Convert minutes to hours and keep current units consistent."],
        ["Adjustment and selection", "Apply the adjustment or safety factor required by the applicable design basis, then select an approved battery size at or above the result. Check cabinet, charger and temperature limits."],
        ["Series batteries", "Two matched 12 V, 7 Ah batteries in series form 24 V, 7 Ah in the ideal model. Series voltage adds; ampere-hour capacity does not."]
      ],
      batteryQuestions
    ),
    makeLesson(
      "voltage-drop", "15", "Wire selection and voltage-drop calculations", "Operation & diagnosis",
      "Prove that the farthest or worst-case appliance remains inside its listed operating range.",
      "NFPA 70 (2020) Art. 760 navigation · NFPA 72 (2022) design documentation · manufacturer data",
      "Simplified end-load model: Vdrop = I × total loop resistance. Distributed loads require segment-by-segment current and resistance calculations.",
      ["Find loop resistance", "Calculate each segment", "Compare minimum load voltage"],
      [
        ["Why drop occurs", "Every conductor has resistance. Load current through the outgoing and return path produces voltage drop, so both conductors matter."],
        ["End-load model", "For a single end load, Vdrop = I × total loop resistance and Vload = Vsupply − Vdrop. Keep wire length, conductor resistance and current units consistent."],
        ["Distributed loads", "Current decreases after each appliance branch. Calculate drop by segment using the current that actually flows through that segment, then sum drops to each point."],
        ["Design decision", "Compare worst-case load voltage with the listed appliance minimum and supply operating range. Account for approved current values, synchronization, temperature and conductor limitations."]
      ],
      dropQuestions
    ),
    makeLesson(
      "communications", "16", "Annunciation, supervising stations & emergency communications", "Operation & diagnosis",
      "Follow a signal from the initiating point to local display, occupant notification and any off-premises destination.",
      "NFPA 72 (2022) Ch. 10, 23, 24 and 26 navigation · approved sequence",
      "Architecture overview only. Transmission methods, redundancy, timing and failure indications depend on the listed system, service and governing edition.",
      ["Local annunciation", "Transmission path", "Receiving station response"],
      [
        ["Annunciation", "Displays and remote annunciators communicate point, zone and system status. Labels must match the actual device and location so responders can act on the information."],
        ["Supervising stations", "Protected-premises systems can transmit alarm, supervisory and trouble signals to a supervising station. Coordinate tests before sending signals and confirm receipt and restoration."],
        ["Transmission technologies", "IP, cellular, radio and legacy telephone-based methods have different supervision and service requirements. Do not treat a network link as reliable merely because it has internet access."],
        ["Emergency communications", "Voice and mass-notification functions add message, intelligibility, priority and survivability considerations. Verify the approved emergency response plan and sequence."]
      ],
      communicationQuestions
    ),
    makeLesson(
      "code", "17", "NFPA 72 and NEC navigation", "Code & field practice",
      "Find the controlling scope, definition, requirement, exception and table instead of memorizing isolated numbers.",
      "NICET exam basis: NFPA 72 (2022), NFPA 70 (2020), Ugly's (2020) for Level I · verified December 3, 2026",
      "Edition control is part of every lookup. Exam references, the latest published code and the AHJ-adopted field edition can be different.",
      ["Choose the document", "Read scope and definitions", "Follow cross-references and exceptions"],
      [
        ["Three edition contexts", "For the February 15, 2027 Level I exam, use NICET's listed exam editions. For field work, use the edition and amendments adopted by the AHJ and project. NFPA 72's latest published edition is 2025."],
        ["NFPA 72 map", "Use Ch. 7 for documentation, 10 fundamentals, 12 pathways, 14 inspection/testing, 17 initiating devices, 18 notification, 21 interfaces, 23 protected premises, 24 emergency communications and 26 supervising stations."],
        ["NEC map", "Start with Articles 110, 300 and 760 for equipment, general wiring methods and fire alarm circuits. Read each article's scope and follow referenced articles rather than applying a familiar rule everywhere."],
        ["Lookup method", "Extract the nouns and condition from the question, choose the document, use the index or short search phrase, read the whole paragraph and exceptions, then confirm the edition and units."]
      ],
      codeQuestions
    ),
    makeLesson(
      "installation", "18", "Placement, wiring and listed installation requirements", "Code & field practice",
      "Turn approved documents into work that is supported, separated, terminated, labeled, firestopped and testable.",
      "NFPA 72 (2022) Ch. 7, 10, 12, 17 and 18 · NFPA 70 (2020) Art. 110, 300 and 760",
      "No placement distance or wiring rule is universal. Occupancy, ceiling geometry, airflow, environment, listing, adopted code and approved design all matter.",
      ["Approved plan", "Listed installation", "Inspect and test the result"],
      [
        ["Before work", "Review approved plans, specifications, device data, circuit schedule, sequence and site conditions. Resolve conflicts through the responsible parties before relocating or substituting equipment."],
        ["Pathways", "Use permitted cable and raceway methods; maintain required separation; support conductors independently where required; protect penetrations with an approved firestop system."],
        ["Devices", "Mount equipment in accessible locations and follow spacing, airflow, environmental and orientation criteria. Match terminals, addresses, labels and EOL locations to the documents."],
        ["Completion", "Inspect terminations, test affected functions and interfaces, resolve deficiencies, update record information and leave the system fully restored."]
      ],
      installationQuestions
    ),
    makeLesson(
      "maintenance", "19", "Inspection, testing, maintenance and restoration", "Code & field practice",
      "Plan the work, use the correct test method, document deficiencies and prove restoration before leaving.",
      "NFPA 72 (2022) Ch. 14 navigation · manufacturer instructions · site impairment procedure",
      "Frequencies and methods must be read from the applicable edition and device row. A generic interval or magnet response is not a universal test.",
      ["Notify and coordinate", "Inspect and functionally test", "Restore and document"],
      [
        ["Different activities", "Inspection is primarily visual; testing demonstrates operation; maintenance keeps or restores equipment to service. Sensitivity evaluation is not proven merely because a detector enters alarm."],
        ["Plan", "Review records and scope, notify affected parties, coordinate with the supervising station and other trades, protect occupants and follow impairment procedures before disabling functions."],
        ["Test", "Use the listed method and correct instrument. Verify the initiating device, panel indication, notification, interfaces, transmission and documentation required by the test scope."],
        ["Restore", "Remove bypasses, reconnect outputs, reset the system, confirm normal status and signal receipt, notify parties, record results and clearly communicate unresolved deficiencies."]
      ],
      maintenanceQuestions
    ),
    makeLesson(
      "drawings", "20", "Floor plans, risers and sequence matrices", "Code & field practice",
      "Cross-check symbols, tags, circuits and required input-output actions across the full drawing set.",
      "NFPA 72 (2022) Ch. 7 and 21 navigation · NYS Module 4",
      "Drawings are diagrammatic. A riser is not necessarily the literal cable route, and project symbols must be read from that project's legend.",
      ["Floor plan: location", "Riser: interconnection", "Matrix: cause and effect"],
      [
        ["Floor plans", "Read the legend, scale, room names, ceiling information, device tags and circuit identifiers. Trace which devices serve each space and compare schedules."],
        ["Risers", "A riser summarizes connections among control units, power supplies, levels and circuits. Match circuit and point tags back to plans and schedules."],
        ["Sequence matrix", "The sequence of operations defines which outputs respond to each input: notification, door release, elevator recall, fan control, annunciation and transmission."],
        ["Record set", "When approved field conditions change, update record drawings and related documentation so the installed system can be tested and serviced accurately."]
      ],
      drawingQuestions
    ),
    makeLesson(
      "submittals", "21", "Submittals, schedules, calculations and system layout", "Code & field practice",
      "Assemble a coordinated package that demonstrates equipment compatibility, circuit capacity and required system operation.",
      "NFPA 72 (2022) Ch. 7 navigation · NFPA 70 (2020) · IBC/project criteria as applicable",
      "This lesson teaches document relationships, not independent engineering authorization. Design responsibility and submission requirements vary by jurisdiction and project.",
      ["Plans and risers", "Product data and schedules", "Calculations and sequence"],
      [
        ["Package contents", "A coordinated submittal can include plans, risers, device and circuit schedules, product data, calculations, sequence of operations and required forms."],
        ["Consistency", "Device model, address, circuit, candela or tap, location and interface tags should agree across drawings, schedules, calculations and programming documents."],
        ["Calculations", "Document power-supply loading, secondary-power capacity and voltage drop using approved values and stated assumptions. Show enough work for review."],
        ["Lifecycle", "Shop drawings describe proposed work; completion documents record the accepted system; record/as-built documents reflect approved installed conditions."]
      ],
      submittalQuestions
    ),
    makeLesson(
      "field-troubleshooting", "22", "Integrated field troubleshooting scenarios", "Code & field practice",
      "Combine electrical evidence, panel information, documents and safe work controls into one repeatable workflow.",
      "NYS Module 5 · NFPA 72 (2022) Ch. 10, 12, 14 and 21 navigation · listed diagnostics",
      "Scenarios are training exercises. Site procedures, impairment rules, authorization, listings and the approved sequence control actual field actions.",
      ["Define the symptom", "Test the hypothesis", "Repair, retest, restore"],
      [
        ["Frame the problem", "Record who reported it, the exact panel text, time pattern, affected points, environmental conditions and recent work. Separate symptom from assumed cause."],
        ["Build a hypothesis", "Use the drawings and shared equipment to decide whether the likely scope is one device, a branch, a circuit, a power source, programming or an interface."],
        ["Test methodically", "Coordinate the impairment, use the expected circuit model, divide the path and change one variable at a time. Do not increase fuse ratings or substitute unlisted parts."],
        ["Prove the repair", "Reproduce the original condition if safe, verify every affected input-output function, restore monitoring, review the event log and document cause, action and result."]
      ],
      troubleshootingQuestions
    ),
    makeLesson(
      "exam", "23", "NICET Level I simulations and readiness", "Exam path",
      "Use timed simulations only after the prerequisite path, then turn every miss into a code lookup or field concept you can explain.",
      "NICET FAS Level I: 85 questions / 110 minutes · exam basis verified December 3, 2026",
      "Independent practice only: these are not official NICET questions, and practice scores are not validated predictors of certification results.",
      ["Know the concept", "Locate the reference", "Manage 110 minutes"],
      [
        ["Exam basis", "Your February 15, 2027 exam is before NICET's announced April 26, 2027 update. NICET currently lists NFPA 72 (2022), NFPA 70 (2020) and Ugly's Electrical References (2020) for Level I."],
        ["Blueprint", "NICET's current Level I outline allocates 44–54% to installation, 40–50% to maintenance and 1–11% to submittal preparation/system layout. The 85-question simulation uses 42/38/5, which fits those ranges."],
        ["Method", "On each item, identify what is asked, note qualifiers and units, decide whether to answer from knowledge or a lookup, then verify the selected answer against the full condition."],
        ["Readiness", "Aim for at least 85% on fresh practice with no major weak area. Each weighted mock draws from the same 121 Level I items, so forms overlap. Use another source of unseen questions to measure how well you transfer what you learned."]
      ],
      BANK.filter(function (question) { return question.level === 1; }).map(function (question) { return question.id; })
    ),
    makeLesson(
      "level-ii", "24", "NICET Level II: the next certification stage", "Exam path",
      "Keep Level II visibly subsequent: expand from supervised trainee work to routine work under limited supervision after Level I preparation.",
      "NICET FAS Level II outline and reference list · verify again when scheduling",
      "Level II is a separate certification stage with experience and performance requirements. Completing this lesson does not confer eligibility or certification.",
      ["Level I foundation", "Broader technical responsibility", "Verify the future exam basis"],
      [
        ["When to begin", "Finish the Level I path and exam first. NICET describes Level II technicians as performing routine tasks under limited supervision and documents at least two years of fire alarm systems experience."],
        ["Scope", "The current outline covers installation, maintenance, submittal preparation/system layout, and management/supervision, including commissioning, coordination, drawings and power calculations."],
        ["Exam", "The current Level II exam is 110 questions in 155 minutes. The present reference list includes NFPA 72 (2022), NFPA 70 (2020) and IBC (2021)."],
        ["Edition transition", "NICET lists April 26, 2027 for the updated exams. Its draft Level II references are NFPA 72 (2025), NFPA 70 (2023) and IBC (2024). Recheck the official outline and reference list for your appointment."]
      ],
      BANK.filter(function (question) { return question.level === 2; }).map(function (question) { return question.id; })
    )
  ];

  var legacyGraphics = new Map(LESSONS.map(function (lesson) { return [lesson.id, lesson.graphic]; }));
  var activityByLesson = {
    electric: { view: "lab", target: "v", label: "Explore current in the Ohm’s Law lab" },
    "ohms-law": { view: "lab", target: "v", label: "Try the Ohm’s Law calculator" },
    conventional: { view: "lab", target: "fault", label: "Try the conventional IDC simulator" },
    circuits: { view: "lab", target: "fault", label: "Compare the IDC model with NAC and SLC" },
    supervision: { view: "lab", target: "fault", label: "Compare normal, open and closed states" },
    faults: { view: "lab", target: "fault", label: "Compare open and short readings" },
    power: { view: "lab", target: "sb", label: "Try the battery calculator" },
    "voltage-drop": { view: "lab", target: "supply", label: "Try the voltage-drop calculator" },
    code: { view: "reference", label: "Open code lookup drills" },
    exam: { view: "practice", label: "Start 85-question timed Level I mock", mock: true },
    "level-ii": { view: "practice", label: "Open the Level II practice bank", level: 2 }
  };
  var workedExamples = {
    electric: ["A battery and lamp are connected through an open switch. Predict the lamp state.", "The lamp is off because the open switch breaks the return path. The battery still has voltage across its terminals."],
    "ohms-law": ["An ideal 24 V source feeds a 120 Ω resistor. Find the current in A and mA, then the power.", "I = 24 ÷ 120 = 0.20 A = 200 mA. P = 24 × 0.20 = 4.8 W."],
    "series-parallel": ["Compare two ideal 120 Ω resistors on 24 V, first in series and then in parallel.", "Series: 240 Ω total, 0.10 A through both, 12 V across each. Parallel: 24 V across each, 0.20 A per branch and 0.40 A total, so the equivalent resistance is 60 Ω."],
    conventional: ["In the lab, trace the normal path to the end-of-line resistor. Then choose an open field conductor.", "In normal condition, the panel reads through the field wires to the resistor. An open interrupts the path, so the model displays OL and trouble."],
    power: ["In the battery lab, use 0.4 A for 24 hours and 2.4 A for 5 minutes. Try a factor of 1.0, then 1.2.", "The standby load uses 9.60 Ah and the alarm load uses 0.20 Ah. Together they use 9.80 Ah. The illustrative 1.2 factor yields 11.76 Ah. Verify approved sizes and the actual required factor before selecting equipment."],
    "voltage-drop": ["An ideal 24 V source feeds a 0.5 A load at the first tap and a 1.0 A load at the end. Each span has 1 Ω loop resistance. Find both load voltages.", "The first span carries both loads, so it drops 1.5 V and leaves 22.5 V at the tap. The second carries only 1.0 A and drops 1 V, leaving 21.5 V at the end."],
    code: ["Where would you look up the functional test method and frequency for a smoke detector?", "Choose the governing edition first. In NFPA 72 (2022), start in Chapter 14, locate the device and activity in the applicable tables, and read the notes and exceptions. Use the listed detector instructions for the approved method."],
    drawings: ["A smoke detector appears as S-12 in Room 204 on the floor plan. Which documents establish its circuit and what should happen when it operates?", "Find S-12 in the device schedule and verify its assigned circuit on the riser. Use the sequence matrix to identify which notifications and interfaces are expected. Resolve any mismatch through the approved revision process."],
    submittals: ["A floor plan shows four appliances on NAC 2, but the load calculation lists five. What belongs in the review response?", "Identify the discrepancy and reconcile the plan, schedule, product data and circuit load before approval. Recalculate voltage at the applicable loads after confirming the correct count and settings."],
    "field-troubleshooting": ["An authorized acceptance test reports a detector correctly, but the required fan response fails. What would you verify before accepting the result?", "Check the approved sequence and event history, then coordinate with the HVAC trade to verify the command and the fan response. Record the deficiency, follow the site procedure, and retest the affected functions after correction."]
  };
  curriculum.forEach(function (current, index) {
    current.prerequisites = index === 0 ? [] : [curriculum[index - 1].id];
    current.activity = activityByLesson[current.id];
    current.example = workedExamples[current.id];
  });

  LESSONS.splice.apply(LESSONS, [0, LESSONS.length].concat(curriculum));

  goals.splice(
    0,
    goals.length,
    "Explain voltage, current, resistance and safe meter use",
    "Identify IDC, NAC and SLC",
    "Explain open, short and ground faults",
    "Navigate NFPA 72 and NEC",
    "Calculate battery capacity and voltage drop",
    "Interpret floor plans, risers and interfaces",
    "Score 85%+ on three fresh full-length practice exams",
    "Compare conventional and addressable system operation",
    "Explain EOL supervision and pathway performance",
    "Trace alarm, supervisory and trouble signals",
    "Verify relays, modules and emergency-control interfaces",
    "Plan inspection, testing, restoration and documentation",
    "Keep Level II preparation after the Level I path"
  );

  var style = document.createElement("style");
  style.id = "academy-v4-styles";
  style.textContent = [
    ".pathIntro{border-color:#5a7890;background:linear-gradient(135deg,#192633,#15212c)}",
    ".editionGrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:10px;margin-top:12px}",
    ".editionGrid>div{background:#101820;border:1px solid var(--line);border-radius:9px;padding:12px}",
    ".stagePill{display:inline-block;border:1px solid var(--line);border-radius:999px;padding:3px 9px;color:var(--accent);font-size:12px;margin-bottom:6px}",
    ".lessonNav{display:block}.lessonStage{padding:.6rem 0}.lessonStage summary{color:var(--accent)}",
    ".stageLessons,.concepts{display:grid;grid-template-columns:repeat(auto-fit,minmax(175px,1fr));gap:8px;margin-top:10px}",
    ".concepts{padding:0;list-style:none;margin:12px 0}.concepts li{padding:8px 12px;border:1px solid var(--line);border-radius:8px;font-size:1rem}",
    ".lessonNav button.pending{border-style:dashed;color:var(--muted)}",
    ".lessonNav button.level2{border-color:#c3a6ff}",
    ".prereq{border-left:3px solid #f2c577;background:#201f1c;padding:10px 12px;border-radius:0 8px 8px 0}",
    ".model-note{border-left:3px solid #c3a6ff;background:#181a28;padding:10px 12px;border-radius:0 8px 8px 0}",
    ".mastery-note{color:var(--green)}",
    ".choiceReview{margin:10px 0;padding-left:20px}",
    ".choiceReview li{margin:6px 0}",
    "#lessonBody,#lessonCheckpoint{scroll-margin-top:7rem}",
    "@media(max-width:520px){.editionGrid{grid-template-columns:1fr}.stageLessons{grid-template-columns:1fr}#lessonBody,#lessonCheckpoint{scroll-margin-top:1rem}}"
  ].join("");
  document.head.appendChild(style);

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, function (character) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[character];
    });
  }

  function conceptGraphic(lesson) {
    var labels = lesson.visual.map(function (label) { return "<li>" + escapeHtml(label) + "</li>"; }).join("");
    var diagram = legacyGraphics.get(lesson.id) || (lesson.id === "meters-safety" ? legacyGraphics.get("electric") : "");
    return '<ul class="concepts" aria-label="Key concepts">' + labels + "</ul>" + (diagram || "");
  }

  function prerequisiteStatus(lesson) {
    var missing = lesson.prerequisites.filter(function (id) {
      return !state.lessons[id] || !state.lessons[id].passed;
    });
    return {
      met: missing.length === 0,
      missing: missing,
      names: missing.map(function (id) {
        var prerequisite = LESSONS.find(function (candidate) { return candidate.id === id; });
        return prerequisite ? prerequisite.n + " " + prerequisite.title : id;
      })
    };
  }

  function questionsFor(lesson) {
    var wanted = new Set(lesson.questionIds);
    return BANK.filter(function (question) { return wanted.has(question.id); });
  }

  function authoredChecks(lesson) {
    return (window.ACADEMY_LESSON_CHECKS || {})[lesson.id] || [];
  }

  function chooseLesson(index, scroll) {
    lessonIndex = index;
    renderLesson();
    if (scroll) {
      $("activeLessonTitle").focus({ preventScroll: true });
      $("lessonBody").scrollIntoView({ block: "start" });
    }
  }

  function openActivity(activity) {
    if (activity.mock) {
      $("quick").click();
      return;
    }
    if (activity.level && !run) {
      $("level").value = String(activity.level);
      updateSelect();
      $("mode").value = "learn";
      $("size").value = "all";
      availability();
    }
    view(activity.view);
    if (activity.target) $(activity.target).focus();
  }

  updateLessonStatus = function () {
    var levelOneLessons = LESSONS.slice(0, 23);
    var levelOnePassed = levelOneLessons.filter(function (lesson) {
      return state.lessons[lesson.id] && state.lessons[lesson.id].passed;
    }).length;
    var levelTwoPassed = !!(state.lessons["level-ii"] && state.lessons["level-ii"].passed);
    $("lessonCount").textContent =
      levelOnePassed + " of 23 Level I lessons mastered · Level II next step: " +
      (levelTwoPassed ? "mastered" : "not yet mastered");
    $("lessonStatus").firstElementChild.style.width = (100 * levelOnePassed / 23) + "%";
  };

  lessonNav = function () {
    var nav = $("lessonNav");
    var expanded = new Set(Array.from(nav.querySelectorAll(".lessonStage[open]"), function (group) { return group.dataset.stage; }));
    nav.replaceChildren();
    var group;
    var groupButtons;
    var stage;
    LESSONS.forEach(function (lesson, index) {
      if (stage !== lesson.stage) {
        stage = lesson.stage;
        group = document.createElement("details");
        group.className = "lessonStage";
        group.dataset.stage = stage;
        group.open = expanded.has(stage) || LESSONS[lessonIndex].stage === stage;
        var heading = document.createElement("summary");
        heading.textContent = stage;
        groupButtons = document.createElement("div");
        groupButtons.className = "stageLessons";
        group.append(heading, groupButtons);
        nav.append(group);
      }
      var status = prerequisiteStatus(lesson);
      var passed = !!(state.lessons[lesson.id] && state.lessons[lesson.id].passed);
      var button = document.createElement("button");
      button.className =
        (index === lessonIndex ? "active " : "") +
        (!passed && !status.met ? "pending " : "") +
        (lesson.id === "level-ii" ? "level2" : "");
      button.setAttribute("aria-pressed", index === lessonIndex ? "true" : "false");
      button.innerHTML =
        "<strong>" + escapeHtml(lesson.n + " · " + lesson.title) + "</strong><br>" +
        '<span class="badge2">' + (passed ? "Checkpoint passed" : status.met ? "Ready" : "Review prerequisite first") + "</span>";
      button.onclick = function () {
        chooseLesson(index, true);
      };
      groupButtons.appendChild(button);
    });
    updateLessonStatus();
  };

  renderLesson = function () {
    var lesson = LESSONS[lessonIndex];
    var status = prerequisiteStatus(lesson);
    var activity = lesson.activity;
    lessonRun = null;
    lessonNav();
    var prerequisiteText = lesson.prerequisites.length
      ? (status.met
          ? "Prerequisite met: " + LESSONS[lessonIndex - 1].n + " " + LESSONS[lessonIndex - 1].title + "."
          : "Recommended first: " + status.names.join(", ") + ". You can review or test this lesson at any time.")
      : "Starting point: no prior electrical knowledge is assumed.";
    var blocks = lesson.blocks.map(function (block) {
      return "<article><h3>" + escapeHtml(block[0]) + "</h3><p>" + escapeHtml(block[1]) + "</p></article>";
    }).join("");
    var element = $("lessonBody");
    element.innerHTML =
      '<div class="panel">' +
      '<span class="stagePill">' + escapeHtml(lesson.stage) + "</span>" +
      '<div class="eyebrow">LESSON ' + escapeHtml(lesson.n) + (lesson.id === "level-ii" ? " · LEVEL II NEXT" : " · LEVEL I PATH") + "</div>" +
      '<h2 id="activeLessonTitle" tabindex="-1">' + escapeHtml(lesson.title) + "</h2>" +
      '<p class="muted">' + escapeHtml(lesson.desc) + "</p>" +
      '<p class="prereq"><strong>Prerequisite:</strong> ' + escapeHtml(prerequisiteText) + "</p>" +
      conceptGraphic(lesson) +
      '<div class="lessonText">' + blocks + "</div>" +
      (lesson.example ? '<h3>Try it</h3><p>' + escapeHtml(lesson.example[0]) + '</p><details><summary>Show worked answer</summary><p>' + escapeHtml(lesson.example[1]) + "</p></details>" : "") +
      '<p class="model-note"><strong>Model boundary:</strong> ' + escapeHtml(lesson.model) + "</p>" +
      '<p class="study-note"><small>Study pointer: ' + escapeHtml(lesson.ref) + ". Chapter references are navigation aids; consult the actual exam or adopted edition.</small></p>" +
      '<p class="mastery-note"><small>A passing check requires at least ' + MASTERY_PERCENT + "% correct. Write your reasoning and compare it with the feedback for each answer.</small></p>" +
      '<div class="lessonToolbar">' +
      (activity ? '<button id="openLessonActivity">' + escapeHtml(activity.label) + "</button>" : "") +
      '<button id="beginCheckpoint" class="primary">Start knowledge check</button>' +
      "</div></div><div id=\"lessonCheckpoint\"></div>";
    if (activity) $("openLessonActivity").onclick = function () { openActivity(activity); };
    $("beginCheckpoint").onclick = startCheckpoint;
  };

  startCheckpoint = function () {
    var lesson = LESSONS[lessonIndex];
    var checkpoint = $("lessonCheckpoint");
    var core = authoredChecks(lesson);
    var candidates = core.concat(shuffle(questionsFor(lesson)).slice(0, Math.max(0, lesson.checkpointSize - core.length)));
    if (!candidates.length) {
      checkpoint.innerHTML = '<div class="panel"><h2>Knowledge check unavailable</h2><p>No preserved question IDs are mapped to this lesson. The rest of the academy remains available.</p></div>';
      return;
    }
    lessonRun = {
      qs: candidates,
      idx: 0,
      answers: [],
      notes: [],
      done: false
    };
    renderCheckpoint();
    checkpoint.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  renderCheckpoint = function () {
    var lesson = LESSONS[lessonIndex];
    var run = lessonRun;
    var element = $("lessonCheckpoint");
    if (!run || !run.qs.length) {
      element.innerHTML = '<div class="panel"><h2>Knowledge check unavailable</h2><p>Review the lesson and use Practice while the question mapping is checked.</p></div>';
      return;
    }
    if (run.done) {
      var correct = run.answers.filter(function (answer) { return answer.good; }).length;
      var required = Math.ceil(run.qs.length * lesson.mastery / 100);
      var passed = correct >= required;
      var previous = state.lessons[lesson.id];
      state.lessons[lesson.id] = {
        passed: !!(previous && previous.passed) || passed,
        last: correct,
        total: run.qs.length,
        notes: run.notes
      };
      save();
      lessonNav();
      var nextButton = passed && lessonIndex < LESSONS.length - 1
        ? ' <button id="advanceLesson" class="primary">Next lesson</button>'
        : "";
      element.innerHTML =
        '<div class="panel"><h2>Knowledge check: ' + correct + "/" + run.qs.length + "</h2>" +
        "<p>" + (passed
          ? "Checkpoint passed. Return later and see if you can still explain your answers without looking."
          : "You need " + required + "/" + run.qs.length + " to meet the " + lesson.mastery + "% target. Review the explanations before you retry.") +
        '</p><button id="retryCheck">Retry knowledge check</button>' + nextButton + "</div>";
      $("retryCheck").onclick = startCheckpoint;
      if ($("advanceLesson")) {
        $("advanceLesson").onclick = function () {
          chooseLesson(lessonIndex + 1, true);
        };
      }
      return;
    }

    var question = run.qs[run.idx];
    var choices = shuffle(question.options);
    element.innerHTML =
      '<div class="panel checkpoint"><div class="eyebrow">KNOWLEDGE CHECK · ' + (run.idx + 1) + "/" + run.qs.length + "</div>" +
      "<h2>" + escapeHtml(question.q) + "</h2>" +
      '<fieldset id="checkChoices"><legend class="muted">Choose the best answer</legend>' +
      choices.map(function (answer, index) {
        return '<label><input name="lessonChoice" type="radio" value="' + index + '">' +
          String.fromCharCode(65 + index) + ". " + escapeHtml(answer) + "</label>";
      }).join("") +
      '</fieldset><label for="reason">Explain your reasoning in your own words</label>' +
      '<textarea id="reason" placeholder="What principle, calculation or reference supports your choice?"></textarea>' +
      '<p class="muted">Your explanation is saved locally for self-review; it is not automatically graded.</p>' +
      '<button class="primary" id="submitCheck">Check understanding</button>' +
      '<div id="lessonFeedback" aria-live="polite"></div></div>';

    $("submitCheck").onclick = function () {
      var picked = element.querySelector("input:checked");
      var reason = $("reason").value.trim();
      if (!picked || !reason) {
        $("lessonFeedback").textContent = "Choose an answer and write your reasoning first.";
        return;
      }
      var answer = choices[Number(picked.value)];
      var good = answer === question.options[0];
      run.answers.push({ good: good });
      run.notes.push({ id: question.id, reason: reason, answer: answer, correct: question.options[0] });
      record(question, answer);
      element.querySelectorAll("input").forEach(function (input) {
        input.disabled = true;
        var label = input.closest("label");
        if (choices[Number(input.value)] === question.options[0]) label.classList.add("correct");
        else if (input.checked) label.classList.add("wrong");
      });
      $("reason").disabled = true;
      $("submitCheck").disabled = true;
      var comparison = question.distractors ? choices.filter(function (choice) {
        return choice !== question.options[0];
      }).map(function (choice) {
        var reason = question.distractors[question.options.indexOf(choice) - 1];
        return "<li><strong>" + escapeHtml(choice) + "</strong> — " + escapeHtml(reason) + "</li>";
      }).join("") : "";
      $("lessonFeedback").innerHTML =
        "<p><strong>" + (good ? "Correct" : "Review needed") + "</strong> — " + escapeHtml(question.why) + "</p>" +
        (comparison ? '<ul class="choiceReview">' + comparison + "</ul>" : "") +
        '<p class="muted">Reference pointer: ' + escapeHtml(question.ref) + "</p>" +
        '<button class="primary" id="nextCheck">' +
        (run.idx === run.qs.length - 1 ? "See result" : "Next question") + "</button>";
      $("nextCheck").onclick = function () {
        if (run.idx === run.qs.length - 1) run.done = true;
        else run.idx += 1;
        renderCheckpoint();
      };
    };
  };

  var learn = $("learn");
  if (learn && !$("academyPathIntro")) {
    var intro = document.createElement("div");
    intro.id = "academyPathIntro";
    intro.className = "panel pathIntro";
    intro.innerHTML =
      '<div class="eyebrow">24-LESSON PREREQUISITE PATH</div>' +
      "<h2>Level I mastery first; Level II follows</h2>" +
      '<p>Start with the first incomplete lesson for the recommended sequence. Each lesson lists the concepts to learn first. You can also jump directly to any checkpoint for review.</p><button class="primary" id="resumeLesson">Continue recommended path</button>' +
      '<div class="editionGrid">' +
      '<div><strong>February 15, 2027 exam basis</strong><br><small>NFPA 72 (2022), NFPA 70 (2020), Ugly&#39;s (2020). Verified ' + VERIFIED_ON + '.</small></div>' +
      '<div><strong>Later NICET update</strong><br><small>NICET lists April 26, 2027 for the FAS exam update based on NFPA 72 (2025).</small></div>' +
      '<div><strong>Field work</strong><br><small>The AHJ-adopted edition, amendments, approved documents, listing and manufacturer instructions control.</small></div>' +
      "</div>" +
      '<p><small><a href="https://www.nicet.org/exams/references/" target="_blank" rel="noopener">Official NICET reference list</a> · ' +
      '<a href="https://www.nicet.org/certification-programs/electrical-and-mechanical-systems/fire-alarm-systems/" target="_blank" rel="noopener">Official FAS program page</a></small></p>';
    var firstPanel = learn.querySelector(".panel");
    firstPanel.insertAdjacentElement("beforebegin", intro);
  }

  function resumeRecommended() {
    var index = LESSONS.findIndex(function (lesson) { return !state.lessons[lesson.id]?.passed; });
    chooseLesson(index < 0 ? 22 : index, true);
  }
  $("resumeLesson").onclick = resumeRecommended;
  $("learnStart").textContent = "Continue learning path";
  $("learnStart").onclick = function () {
    view("learn");
    resumeRecommended();
  };
  document.body.dataset.curriculumVersion = VERSION;

  lessonIndex = Math.min(lessonIndex, LESSONS.length - 1);
  lessonNav();
  if ($("lessonBody").innerHTML) renderLesson();
  renderReadiness();

  var lastDay = new Date().toDateString();
  function refreshCountdown() {
    var day = new Date().toDateString();
    if (day !== lastDay) {
      lastDay = day;
      dashboard();
    }
  }
  setInterval(refreshCountdown, 30000);
  document.addEventListener("visibilitychange", refreshCountdown);
}());

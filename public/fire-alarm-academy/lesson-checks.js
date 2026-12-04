window.ACADEMY_LESSON_CHECKS = {
  "electric": [
    {
      id: "lc-electric-01",
      q: "What must exist for steady current to flow through a load?",
      options: ["A complete conductive path from the source through the load and back", "Voltage at only one unconnected terminal", "A resistor placed beside the conductor", "An open switch anywhere in the path"],
      why: "Current is charge flow around a complete path. Trace from one source terminal, through the load, and back to the other source terminal; if that return path is open, steady current cannot flow even though voltage may still be measurable.",
      ref: "Electrical fundamentals · complete-circuit model",
      distractors: ["A voltage reading at one point does not create a return path for current.", "A nearby component has no electrical effect unless it is actually connected into the circuit.", "An open switch breaks the conductive path and stops steady current in this model."]
    },
    {
      id: "lc-electric-02",
      q: "Which statement best describes voltage?",
      options: ["It is electrical potential difference between two points", "It is the amount of current used up by a load", "It is the opposition to current measured in ohms", "It is proof that a closed circuit is carrying current"],
      why: "Voltage compares electrical potential between two points and is measured in volts. A source can have voltage across its terminals while the circuit is open, so voltage alone does not prove that current is flowing.",
      ref: "Electrical fundamentals · voltage, current and resistance",
      distractors: ["Loads convert electrical energy, but current is not a quantity that is simply used up.", "Opposition to current is resistance, not voltage.", "Voltage can exist across an open circuit, so it does not by itself prove a complete path or current flow."]
    }
  ],
  "ohms-law": [
    {
      id: "lc-ohms-law-01",
      q: "In an ideal resistive circuit, the voltage stays the same while resistance increases. What happens to current?",
      options: ["Current decreases", "Current increases", "Current stays the same in every case", "Current becomes voltage"],
      why: "Ohm's Law gives I = V / R. With the numerator unchanged, increasing the denominator makes the current smaller; this relationship is also a useful reasonableness check after a calculation.",
      ref: "Electrical fundamentals · Ohm's Law",
      distractors: ["At fixed voltage, greater resistance opposes current more rather than producing more current.", "Current stays unchanged only when the relevant voltage-to-resistance ratio stays unchanged.", "Current and voltage are different electrical quantities with different units; one does not become the other."]
    },
    {
      id: "lc-ohms-law-02",
      q: "A calculation gives 500 milliamperes. What is that value in amperes?",
      options: ["0.5 A", "5 A", "50 A", "500 A"],
      why: "One ampere equals 1,000 milliamperes. Divide 500 by 1,000 to convert milliamperes to amperes: 500 mA = 0.5 A.",
      ref: "Electrical fundamentals · metric unit conversions",
      distractors: ["5 A would equal 5,000 mA, not 500 mA.", "50 A would equal 50,000 mA and is off by two decimal places.", "500 A treats milliamperes as though they were already amperes and ignores the 1,000-to-1 conversion."]
    }
  ],
  "series-parallel": [
    {
      id: "lc-series-parallel-01",
      q: "What electrical quantity is the same across ideal branches connected in parallel?",
      options: ["Voltage", "Branch current", "Branch resistance", "Total power in every branch"],
      why: "Parallel branches connect to the same two electrical nodes, so each branch has the same voltage across it. The individual branch currents depend on the loads and add to form total current.",
      ref: "Electrical fundamentals · parallel circuits",
      distractors: ["Branch currents can differ because each branch may have a different resistance or load.", "Parallel branches do not have to contain equal resistance.", "Branch power depends on both voltage and branch current, so it need not be equal."]
    },
    {
      id: "lc-series-parallel-02",
      q: "Which statement is true of ideal components connected in series?",
      options: ["They share one current path", "Each component has an independent path back to the source", "Each component must have the full source voltage across it", "Opening one component creates another parallel branch"],
      why: "Series components form one path, so the same current passes through each component. Their voltage drops divide the source voltage, and opening the path stops current through the series circuit.",
      ref: "Electrical fundamentals · series circuits",
      distractors: ["Independent return paths describe parallel branches, not a series chain.", "The individual voltage drops add to the source voltage; each series component does not automatically receive the full source voltage.", "An open breaks the single series path rather than creating a new branch."]
    }
  ],
  "meters-safety": [
    {
      id: "lc-meters-safety-01",
      q: "What is required before measuring resistance on field wiring?",
      options: ["De-energize and isolate the circuit, then verify the absence of voltage", "Leave the circuit energized so the meter has power", "Place the meter in current mode across the source", "Disconnect the meter's protective fuse"],
      why: "A resistance meter applies its own test signal. External voltage can create a hazard, damage the meter, and make the reading meaningless, so the circuit must be de-energized, isolated, and verified before the measurement.",
      ref: "Meter manufacturer instructions · applicable electrical safety procedure",
      distractors: ["Resistance mode supplies its own test signal; an energized circuit is unsafe and can corrupt the result.", "Current mode across a source creates a very low-resistance fault path and is dangerous.", "Protective fuses are safety components and must not be defeated."]
    },
    {
      id: "lc-meters-safety-02",
      q: "How is an ordinary multimeter connected when it is properly measuring current in an authorized training circuit?",
      options: ["In series so the measured current passes through the meter", "In parallel directly across the source", "Across an open switch while set to resistance", "Beside the conductor without an electrical connection"],
      why: "Current measurement requires the meter to become part of the circuit path, so the circuit is opened and the properly configured meter is inserted in series. The correct jack, range, rating, and fuse must also be verified.",
      ref: "Meter manufacturer instructions · current measurement",
      distractors: ["A current-mode meter connected across a source can create a short circuit.", "Resistance mode is for a de-energized, isolated circuit and does not measure operating current.", "A standard multimeter must be electrically connected; merely placing it nearby does not measure conductor current."]
    }
  ],
  "fire-science": [
    {
      id: "lc-fire-science-01",
      q: "What is the best basis for selecting a fire detector technology for a space?",
      options: ["Expected fire signatures, environment, approved design, listing, and installation instructions", "The detector color that best matches the ceiling", "Whichever detector responds to every condition in exactly the same way", "The nearest available device regardless of its listed use"],
      why: "Fires can produce smoke, heat, flame radiation, and gases at different rates. Detector selection must match the expected hazard and environment while following the approved design, governing requirements, listing, and manufacturer instructions.",
      ref: "NFPA 72 (2022) Ch. 17 navigation · listed manufacturer instructions",
      distractors: ["Appearance does not establish sensing performance or suitability.", "No single detector technology responds identically to every fire signature and environment.", "Availability does not override compatibility, listing, application, or the approved design."]
    },
    {
      id: "lc-fire-science-02",
      q: "What does a typical photoelectric spot smoke detector commonly sense?",
      options: ["Light scattered by smoke particles into a sensing element", "Only a rise in room temperature", "Water movement in a sprinkler pipe", "A manual action at a pull station"],
      why: "In the simplified optical model, smoke entering the chamber scatters light toward a sensor. The detector evaluates that optical change; it is not functioning as a heat detector, waterflow switch, or manual station.",
      ref: "NFPA 72 (2022) Ch. 17 navigation · detection principles",
      distractors: ["Temperature response describes heat detection rather than photoelectric smoke detection.", "Sprinkler water movement is monitored by a waterflow device, not an optical smoke chamber.", "A manual fire alarm box depends on a person operating it and is not an automatic smoke sensor."]
    }
  ],
  "devices": [
    {
      id: "lc-devices-01",
      q: "What is the central role of a fire alarm control unit?",
      options: ["Receive inputs, apply programmed logic, supervise the system, and control outputs", "Create smoke so detectors can be tested continuously", "Serve only as a box for spare wire", "Replace every initiating device and notification appliance"],
      why: "The control unit is the system's decision and supervision point. It receives device and circuit information, evaluates programmed cause-and-effect logic, displays conditions, supervises pathways and power, and operates required outputs.",
      ref: "NFPA 72 (2022) Ch. 10 and 23 navigation",
      distractors: ["Approved test tools may introduce a test stimulus, but the control unit does not generate smoke as its normal role.", "The cabinet contains active listed equipment, not merely spare conductors.", "The control unit coordinates field devices; it does not physically replace their sensing and notification functions."]
    },
    {
      id: "lc-devices-02",
      q: "A horn-strobe is primarily which kind of fire alarm component?",
      options: ["A notification appliance", "An initiating device", "An end-of-line resistor", "A standby battery"],
      why: "A horn-strobe communicates an emergency condition to occupants using audible and visible outputs. It is therefore a notification appliance operated by an appropriate output circuit.",
      ref: "NFPA 72 (2022) Ch. 18 navigation",
      distractors: ["Initiating devices report conditions to the system; a horn-strobe produces an occupant notification output.", "An end-of-line component supports supervision and does not notify occupants.", "A battery supplies stored energy and is not an audible or visible appliance."]
    }
  ],
  "conventional": [
    {
      id: "lc-conventional-01",
      q: "In the simplified conventional IDC model, why is the listed end-of-line component installed at the electrically last field point?",
      options: ["So the normal reading proves the field path all the way to the end", "So the panel can ignore all wiring after the first device", "So every initiating device receives a unique address", "So a broken field wire always appears normal"],
      why: "The panel sees the expected end-of-line path through the field wiring. If the component were installed at the panel, the panel could see it while wiring beyond the panel remained open and unsupervised.",
      ref: "Simplified normally open, EOL-supervised IDC model · equipment instructions control",
      distractors: ["The purpose is to supervise the complete intended path, not to ignore downstream wiring.", "Individual device identification is an addressable-system feature; an EOL component does not create addresses.", "A broken path generally removes the expected end-of-line condition rather than making the circuit appear normal."]
    },
    {
      id: "lc-conventional-02",
      q: "What location information does a basic conventional initiating zone usually provide?",
      options: ["The affected zone or group of devices", "The exact individual detector address in every case", "The precise cable break distance", "The name of the technician who installed the device"],
      why: "A conventional circuit groups devices into a zone, so the control unit generally identifies the zone that changed condition. The drawings and zone schedule are then used to locate and investigate the devices in that area.",
      ref: "Conventional system architecture · approved zone schedule",
      distractors: ["Individual point identification is characteristic of addressable devices, not a basic conventional zone.", "A normal zone indication does not calculate the physical distance to a cable fault.", "Installer identity is documentation information and is not encoded by ordinary zone operation."]
    }
  ],
  "addressable": [
    {
      id: "lc-addressable-01",
      q: "What chiefly distinguishes an addressable field device from a conventional device on a shared zone?",
      options: ["The system can identify the individual programmed point", "It can never experience a wiring fault", "It requires no compatible control equipment", "It automatically determines its physical room without programming"],
      why: "An addressable point has an identity that the compatible control unit can poll and display. Its address, programmed label, and actual physical location still must be coordinated and verified.",
      ref: "Addressable system architecture · approved programming and drawings",
      distractors: ["Addressable pathways can still experience opens, shorts, grounds, communication faults, or device failures.", "Protocol and equipment compatibility remain essential in an addressable system.", "The point label and physical location must be programmed and verified; the device does not infer the room by itself."]
    },
    {
      id: "lc-addressable-02",
      q: "Which module is normally used to bring a compatible external contact into an addressable system as an input?",
      options: ["A monitor module", "A control module used only as an output", "A notification appliance", "A standby battery"],
      why: "A monitor module supervises or observes an external initiating contact and reports it as an identified addressable point. The exact wiring, EOL component, and permitted contact type come from the listed instructions.",
      ref: "NFPA 72 (2022) Ch. 23 navigation · listed module instructions",
      distractors: ["A control module is principally used to operate an output; it is not the default input-monitoring choice.", "A notification appliance alerts occupants and does not translate a dry contact into an addressable input.", "A battery supplies power and does not monitor an external contact."]
    }
  ],
  "circuits": [
    {
      id: "lc-circuits-01",
      q: "Which circuit normally operates compatible horns and strobes?",
      options: ["A notification appliance circuit (NAC)", "An initiating device circuit (IDC)", "A signaling line circuit used only as an input zone", "A grounding electrode conductor"],
      why: "A NAC is an output circuit intended to supply and supervise compatible notification appliances. Its loading, polarity, synchronization, and remote voltage must follow the approved design and listed equipment limits.",
      ref: "NFPA 72 (2022) Ch. 18 navigation · equipment instructions",
      distractors: ["An IDC carries information from conventional initiating devices rather than operating occupant notification appliances.", "An SLC communicates with addressable devices and modules; it is not interchangeable with a listed NAC.", "A grounding electrode conductor serves grounding functions and is not a notification output circuit."]
    },
    {
      id: "lc-circuits-02",
      q: "Which pairing correctly matches a circuit with its general purpose?",
      options: ["IDC: conventional inputs; SLC: addressable communications", "IDC: standby batteries; SLC: building grounding", "IDC: speakers only; SLC: sprinkler water supply", "IDC: remote power source; SLC: fire-rated wall"],
      why: "An IDC receives signals from conventional initiating devices, while an SLC communicates with compatible addressable devices and modules. These names describe general functions, but actual terminals and topologies remain equipment-specific.",
      ref: "NFPA 72 (2022) Ch. 12, 17 and 23 navigation",
      distractors: ["Batteries and building grounding are not the defining purposes of IDC and SLC pathways.", "Speakers are notification appliances, and sprinkler water supply is not an SLC function.", "A remote power source and a fire-rated assembly are equipment or construction elements, not these circuit definitions."]
    }
  ],
  "supervision": [
    {
      id: "lc-supervision-01",
      q: "What does a normal end-of-line reading demonstrate in the simplified supervised-circuit model?",
      options: ["The expected field path exists through the end-of-line component", "Every connected device has been functionally tested", "All future faults are impossible", "The circuit has enough voltage under every alarm load"],
      why: "The expected end-of-line condition is evidence of pathway integrity in the normal state. It does not substitute for operating each device, predicting future failures, or checking voltage under alarm load.",
      ref: "Simplified EOL-supervision model · listed panel thresholds control",
      distractors: ["Electrical supervision does not prove that each detector or appliance performs its intended function.", "A normal condition is a present observation, not a guarantee against later faults.", "Standby supervision does not establish adequate operating voltage at remote appliances during alarm."]
    },
    {
      id: "lc-supervision-02",
      q: "What do pathway class designations primarily describe?",
      options: ["Required performance when specified pathway faults occur", "The color of the installed cable", "A universal number of conductors for every system", "The technician's certification level"],
      why: "Pathway class is about performance under defined fault conditions. The actual topology, conductor count, isolation, and survivability features must be read from the approved design, governing requirements, and listed instructions.",
      ref: "NFPA 72 (2022) Ch. 12 navigation",
      distractors: ["Cable color does not define pathway fault performance.", "Different listed systems can achieve required performance with different topologies, so conductor count alone is not the definition.", "Technician credentials and pathway classifications are unrelated categories."]
    }
  ],
  "signals": [
    {
      id: "lc-signals-01",
      q: "A monitored sprinkler control valve moves away from its normal position. Which signal is generally expected?",
      options: ["Supervisory", "Alarm from confirmed smoke", "Trouble from loss of panel power", "Normal with no indication"],
      why: "An off-normal condition in monitored fire protection equipment, such as a valve leaving its normal position, is typically supervisory. The approved sequence and actual programming still determine the specific system response.",
      ref: "NFPA 72 (2022) signal definitions and approved sequence navigation",
      distractors: ["A smoke alarm condition is a different event from an off-normal control valve.", "Loss of panel power is a fire alarm system fault and is normally categorized as trouble.", "The purpose of valve supervision is to report the off-normal condition rather than silently treat it as normal."]
    },
    {
      id: "lc-signals-02",
      q: "The fire alarm control unit loses its normal primary power and operates on standby batteries. Which condition is generally indicated?",
      options: ["Trouble", "Supervisory valve condition", "Confirmed waterflow alarm", "A completed system restoration"],
      why: "Loss of primary power is a system fault even if standby power keeps the control unit operating, so it is generally indicated as trouble. Standby operation preserves service but does not make the power loss normal.",
      ref: "NFPA 72 (2022) Ch. 10 navigation · listed control-unit operation",
      distractors: ["Supervisory is typically used for off-normal monitored fire protection equipment, not loss of panel power.", "Waterflow is an initiating alarm condition and is unrelated to primary-power loss.", "Restoration occurs after the primary-power condition has been corrected and the system status verified."]
    }
  ],
  "faults": [
    {
      id: "lc-faults-01",
      q: "Damaged conductor insulation touches grounded metal. What type of fault does this describe?",
      options: ["A ground fault", "A normal end-of-line condition", "A clean open circuit with no contact", "A correctly loaded notification circuit"],
      why: "The damaged insulation creates an unintended conductive path from the circuit to ground, which is the defining feature of a ground fault. The exact panel indication depends on the listed system and the affected conductor.",
      ref: "Electrical fault fundamentals · listed equipment diagnostics",
      distractors: ["A normal EOL condition follows the intended field path and does not involve unintended contact with ground.", "An open is an interrupted path; this scenario specifically includes contact with grounded metal.", "Correct loading does not include an unintended ground connection."]
    },
    {
      id: "lc-faults-02",
      q: "What is the best first move when investigating an intermittent fire alarm system trouble?",
      options: ["Record the exact message and time, then review history, drawings, and recent changes", "Replace every device on the system immediately", "Reset repeatedly until the message disappears", "Move conductors without documenting their original positions"],
      why: "Intermittent faults require evidence. The exact message, timestamp, affected points, event history, drawings, and recent work help identify a shared pattern before authorized isolation or measurement begins.",
      ref: "NYS Module 5 troubleshooting workflow · approved site procedure",
      distractors: ["Unfocused replacement is costly, can introduce new faults, and discards diagnostic evidence.", "Repeated resets can erase or obscure symptoms without correcting the cause.", "Undocumented conductor changes create additional risk and make restoration harder."]
    }
  ],
  "modules-relays": [
    {
      id: "lc-modules-relays-01",
      q: "What does a dry relay contact provide?",
      options: ["A switching contact that does not itself supply circuit voltage", "A guaranteed source of power for any connected load", "A contact that is always normally closed", "An addressable input without any compatible module"],
      why: "A dry contact changes continuity but does not provide operating voltage. The external circuit supplies its own compatible power, and the contact must remain within its listed voltage, current, and load-type ratings.",
      ref: "Relay fundamentals · listed equipment instructions",
      distractors: ["The external circuit, not the dry contact, supplies operating power.", "Dry describes the absence of supplied voltage, not whether the normal state is open or closed.", "A contact needs an appropriate compatible interface if it is to be reported as an addressable input."]
    },
    {
      id: "lc-modules-relays-02",
      q: "A controlled load exceeds an addressable module's contact rating. What is the proper response?",
      options: ["Use an approved compatible interface rated for the load", "Connect it anyway because the module can communicate", "Install a larger fuse without changing the interface", "Parallel random contacts to increase the rating"],
      why: "Communication compatibility does not increase a contact's electrical rating. The design must use a listed, approved interface whose voltage, current, load type, supervision, and power-source requirements fit the controlled equipment.",
      ref: "Listed module and interface instructions · approved design",
      distractors: ["An addressable protocol does not protect an undersized contact from electrical overload.", "A larger fuse can expose the module and wiring to damaging current and does not change the contact rating.", "Improvised parallel contacts do not create a listed higher-rated interface and may not operate together reliably."]
    }
  ],
  "power": [
    {
      id: "lc-power-01",
      q: "Two matched batteries are connected in series in a listed configuration. What happens to the bank's nominal voltage and ampere-hour rating?",
      options: ["Voltage adds while the ampere-hour rating remains that of one battery", "Ampere-hours add while voltage remains that of one battery", "Both voltage and ampere-hours automatically double", "Both voltage and ampere-hours become zero"],
      why: "In a series string, the same current passes through both batteries, so their nominal voltages add while the ampere-hour capacity remains the rating of one matched battery. Only the listed equipment configuration should be used.",
      ref: "Electrical fundamentals · listed standby-power instructions",
      distractors: ["Adding ampere-hours while retaining voltage describes an ideal parallel relationship, not series.", "Series connection does not automatically add the ampere-hour ratings.", "A proper series connection creates a usable voltage sum rather than eliminating both ratings."]
    },
    {
      id: "lc-power-02",
      q: "What is the sound sequence for a standby-battery capacity calculation?",
      options: ["Compute each current-times-duration contribution, add them, then apply the governing adjustment and select an approved size", "Add current ratings without considering time", "Use only the no-load battery voltage", "Choose the physically largest battery without checking compatibility"],
      why: "Ampere-hours are based on current multiplied by time. Standby and alarm contributions are calculated in consistent units and added; then the applicable edition, design basis, and listed instructions determine any adjustment and approved battery selection.",
      ref: "NFPA 72 (2022) Ch. 10 navigation · listed power-supply instructions",
      distractors: ["Capacity depends on duration as well as current, so current values alone are incomplete.", "No-load voltage does not establish available capacity under the required duty cycle.", "Physical size does not prove electrical compatibility, capacity, listing, or cabinet suitability."]
    }
  ],
  "voltage-drop": [
    {
      id: "lc-voltage-drop-01",
      q: "A simplified circuit carries 1 ampere through 2 ohms of total loop resistance. What is the voltage drop?",
      options: ["2 V", "0.5 V", "1 V", "3 V"],
      why: "Use Vdrop = I x R with total loop resistance: 1 A x 2 ohms = 2 V. The loop resistance includes the applicable outgoing and return conductor path in this simplified end-load model.",
      ref: "Electrical fundamentals · simplified end-load voltage-drop model",
      distractors: ["0.5 V results from dividing instead of multiplying the stated current and resistance.", "1 V ignores half of the stated total loop resistance.", "3 V incorrectly adds the numerical current and resistance instead of applying Ohm's Law."]
    },
    {
      id: "lc-voltage-drop-02",
      q: "A calculation predicts that the most remote appliance will receive less than its listed minimum operating voltage. What should be concluded?",
      options: ["The proposed circuit must be revised and recalculated", "It is acceptable because the power supply nameplate voltage is higher", "The end-of-line component should be removed", "The appliance rating can be ignored during alarm"],
      why: "The appliance must receive voltage within its listed operating range under the required load condition. A higher voltage at the source does not compensate if conductor loss leaves the remote appliance below its minimum.",
      ref: "Listed appliance limits · approved voltage-drop calculation",
      distractors: ["The voltage at the appliance, not only at the source, must meet the listed limit.", "Removing supervision does not correct inadequate operating voltage and creates another defect.", "The appliance rating is especially important during the alarm condition when the circuit is loaded."]
    }
  ],
  "communications": [
    {
      id: "lc-communications-01",
      q: "What is the general purpose of supervising-station communication?",
      options: ["Transmit applicable system signals to an off-premises supervising location", "Replace all local occupant notification", "Measure conductor resistance automatically at every device", "Provide the building's normal telephone service"],
      why: "Supervising-station communication sends applicable alarm, supervisory, and trouble information off premises for handling under the approved service arrangement. It complements, rather than automatically replaces, required local functions.",
      ref: "NFPA 72 (2022) Ch. 26 navigation · approved service arrangement",
      distractors: ["Off-premises reporting does not by itself eliminate required horns, strobes, speakers, or other local outputs.", "Communication equipment reports conditions; it does not inherently perform a meter test at every field device.", "Its life-safety signaling purpose is distinct from ordinary building telephone service."]
    },
    {
      id: "lc-communications-02",
      q: "What is a primary purpose of an emergency voice/alarm communications system?",
      options: ["Provide audible emergency instructions to occupants", "Detect smoke by scattered light", "Store standby energy for the control unit", "Act as the end-of-line component on every circuit"],
      why: "An emergency voice/alarm communications system delivers intelligible emergency messages and signals according to the approved plan. Detection, standby power, and circuit supervision are separate functions that support the overall system.",
      ref: "NFPA 72 (2022) Ch. 24 navigation",
      distractors: ["Optical smoke detection is performed by a detector, not by the voice communication function.", "Batteries and power supplies store or deliver energy; they are not the message-delivery function.", "End-of-line components supervise particular circuits and are not a universal voice-system role."]
    }
  ],
  "code": [
    {
      id: "lc-code-01",
      q: "Which edition should guide a NICET exam lookup question?",
      options: ["The edition listed by NICET for that scheduled exam", "Always the newest edition available", "Any edition with the same cover color", "Only the edition adopted where the candidate lives"],
      why: "Exam questions are based on NICET's published reference list for the scheduled exam. That exam basis can differ from both the newest publication and the edition adopted for field work, so the official list must be checked when scheduling.",
      ref: "Official NICET Fire Alarm Systems reference list",
      distractors: ["A newer publication can contain changed language that is not the basis of the scheduled exam.", "Cover appearance does not establish an edition or exam basis.", "The AHJ-adopted edition controls applicable field work, but NICET separately publishes the editions used for its exam."]
    },
    {
      id: "lc-code-02",
      q: "When researching a fire alarm wiring question, what is the best starting approach?",
      options: ["Identify the issue, open the applicable NFPA 72 or NEC scope, then follow definitions, rules, exceptions, and listings", "Memorize one isolated number without reading its conditions", "Use a different project's drawing as the governing code", "Assume every circuit has identical requirements"],
      why: "Reliable navigation begins by classifying the issue and selecting the correct source. Read the scope and definitions, locate the rule, then check exceptions, referenced material, the adopted or exam edition, and listed equipment instructions.",
      ref: "NFPA 72 (2022) and NFPA 70 (2020) navigation method",
      distractors: ["A number detached from its scope, conditions, and exceptions is easy to misuse.", "Another project's drawing is not a substitute for the governing code and approved documents for the current work.", "Circuit purpose, power limitation, pathway class, environment, and listing can change the applicable requirements."]
    }
  ],
  "installation": [
    {
      id: "lc-installation-01",
      q: "The field ceiling layout differs from the approved fire alarm plan. What should happen before relocating devices?",
      options: ["Coordinate and obtain the required approved revision", "Move devices wherever installation is easiest", "Ignore airflow and obstructions", "Change the record drawing later without design review"],
      why: "Device placement is part of an approved design and can be affected by room geometry, airflow, obstructions, listing, and governing requirements. The discrepancy should be documented and resolved through the responsible parties before installation changes proceed.",
      ref: "Approved documents · NFPA 72 (2022) Ch. 17 and 18 navigation",
      distractors: ["Convenience does not establish compliant coverage or approved placement.", "Airflow and obstructions can materially affect detector or appliance performance.", "Record drawings document approved installed conditions; they do not replace required design coordination before the change."]
    },
    {
      id: "lc-installation-02",
      q: "What must be preserved when fire alarm cable penetrates a fire-resistance-rated assembly?",
      options: ["The required fire-resistance performance using an approved system", "Only the cable's visible color", "An open gap around the cable for future work", "The installer's preferred sealant regardless of listing"],
      why: "A rated wall or floor must continue to perform as required after penetration. The installation uses an appropriate approved firestop system matched to the assembly, penetrant, opening, and project requirements.",
      ref: "NFPA 70 (2020) general installation navigation · approved firestop system",
      distractors: ["Cable color does not restore the rating of the penetrated assembly.", "An unprotected opening can compromise the assembly's fire-resistance performance.", "A preferred product is not sufficient unless it is part of an approved system suitable for the actual condition."]
    }
  ],
  "maintenance": [
    {
      id: "lc-maintenance-01",
      q: "What sequence best protects the building during an authorized fire alarm test?",
      options: ["Coordinate notifications and safeguards, test as planned, restore all functions, verify normal status, and document results", "Begin without telling anyone and leave disabled functions for the next shift", "Reset every event before recording it", "Test only the panel display and assume all outputs worked"],
      why: "Testing can create signals and temporary impairments. Proper work includes advance coordination, required notifications and safeguards, the approved test, end-to-end verification, complete restoration, final notifications, and accurate records.",
      ref: "NFPA 72 (2022) Ch. 14 navigation · approved impairment procedure",
      distractors: ["Unannounced testing and un-restored functions create avoidable life-safety and response risks.", "Recording evidence before reset supports accurate diagnosis and documentation.", "A panel indication alone does not demonstrate that required appliances and interfaces operated."]
    },
    {
      id: "lc-maintenance-02",
      q: "A smoke detector responds when a magnet is applied. What has not necessarily been proven?",
      options: ["That the sensing chamber responds properly to the listed smoke-entry test and meets applicable sensitivity requirements", "That the panel can receive some form of test input", "That the detector has an installed address or zone association", "That the technician can see an indication"],
      why: "A magnet may exercise an electronic test feature, but it does not automatically introduce the physical stimulus used by the sensing chamber or establish sensitivity compliance. Use the listed method and applicable test requirement.",
      ref: "NFPA 72 (2022) Ch. 14 navigation · detector manufacturer instructions",
      distractors: ["A panel response can show that the electronic test signal was received, which is narrower than proving sensing performance.", "The displayed point can still reveal an address or zone even though the sensing chamber was not fully tested.", "A visible indication may occur during the magnet test, but observation alone does not prove the omitted sensing and sensitivity checks."]
    }
  ],
  "drawings": [
    {
      id: "lc-drawings-01",
      q: "What is the primary purpose of a fire alarm riser diagram?",
      options: ["Summarize system interconnections between panels, levels, circuits, and major equipment", "Show the exact physical cable route around every obstacle", "Replace the floor plans and device schedule", "List only the names of project personnel"],
      why: "A riser is a schematic overview that helps trace how major equipment and pathways interconnect, often between levels. It is coordinated with floor plans, schedules, details, and the sequence of operations; it is not necessarily a literal route drawing.",
      ref: "NFPA 72 (2022) Ch. 7 documentation navigation · approved project drawings",
      distractors: ["A schematic riser usually does not depict every bend, support, and obstruction along the actual cable route.", "Floor plans, schedules, and details carry information that a riser alone cannot replace.", "Personnel information is administrative and is not the riser's main technical purpose."]
    },
    {
      id: "lc-drawings-02",
      q: "What should a sequence-of-operations matrix associate?",
      options: ["Each initiating event with its required notification and control outputs", "Every wire color with a purchase price", "Only room names with ceiling heights", "Battery dates with employee schedules"],
      why: "The sequence matrix expresses cause and effect: for a defined input, it identifies the required annunciation, notification, relay, HVAC, door, elevator, or other approved response. It is central to commissioning and troubleshooting interfaces.",
      ref: "NFPA 72 (2022) Ch. 7 and 21 navigation · approved sequence",
      distractors: ["Wire color and cost do not define the programmed cause-and-effect response.", "Room and ceiling information may appear elsewhere but does not replace input-to-output logic.", "Maintenance dates and staffing schedules are not a sequence-of-operations matrix."]
    }
  ],
  "submittals": [
    {
      id: "lc-submittals-01",
      q: "A device schedule lists more appliances than the corresponding floor plan. What should be done first?",
      options: ["Reconcile the documents and verify the intended design before installation", "Use whichever count is larger without review", "Ignore the schedule because drawings are always perfect", "Install both versions and decide after acceptance testing"],
      why: "A mismatch can affect equipment selection, circuit loading, voltage drop, addresses, and acceptance testing. Resolve the discrepancy through the responsible design and approval process so the coordinated submittal describes one buildable system.",
      ref: "NFPA 72 (2022) Ch. 7 documentation navigation · approved submittal process",
      distractors: ["Choosing the larger count does not resolve locations, compatibility, loading, or design intent.", "Plans can contain errors or revisions; the discrepancy must be reconciled rather than assumed away.", "Installing conflicting designs wastes work and can create an unapproved or overloaded system."]
    },
    {
      id: "lc-submittals-02",
      q: "Which pair of checks belongs in a notification-circuit submittal review?",
      options: ["Connected load against supply capacity and remote voltage against listed appliance limits", "Cabinet paint color and technician commute time", "Only source voltage with no conductor or load information", "Only the number of drawing sheets"],
      why: "A circuit can remain within the power supply's current rating yet still deliver inadequate voltage at remote appliances. A useful submittal checks both total loading and conductor-related voltage drop against listed operating limits.",
      ref: "Approved calculations · listed power supply and appliance instructions",
      distractors: ["Appearance and travel time do not establish electrical circuit performance.", "Source voltage alone cannot show the voltage available after loss along the loaded conductor path.", "Document quantity does not verify capacity, voltage drop, compatibility, or appliance operation."]
    }
  ],
  "field-troubleshooting": [
    {
      id: "lc-field-troubleshooting-01",
      q: "Several addressable devices begin dropping offline intermittently after renovation work. What evidence is most useful first?",
      options: ["Event timestamps, affected addresses, recent work areas, circuit drawings, and shared pathway information", "The cabinet color and building street number", "A plan to replace every device immediately", "A reset performed before recording the messages"],
      why: "A group symptom suggests a possible shared pathway, power, connection, or environmental cause. Correlating time, affected points, drawings, and renovation history narrows the search before authorized isolation and measurement.",
      ref: "Integrated troubleshooting workflow · listed system diagnostics",
      distractors: ["Those facts do not identify an electrical or communication pattern.", "Replacing all devices discards evidence and ignores a likely shared cause.", "Resetting first can remove the exact messages and timing needed to diagnose an intermittent fault."]
    },
    {
      id: "lc-field-troubleshooting-02",
      q: "After repairing a fault on a life-safety system, what completes the troubleshooting task?",
      options: ["Retest affected functions, restore every disablement, verify normal status, notify required parties, and document the work", "Leave the circuit isolated because the fault is no longer visible", "Test only the replaced part and ignore connected outputs", "Erase the event history and omit the repair record"],
      why: "A repair is not complete until the system's affected end-to-end functions are demonstrated, temporary measures are removed, normal status is confirmed, required communications are made, and the result is documented.",
      ref: "NFPA 72 (2022) Ch. 14 navigation · approved restoration procedure",
      distractors: ["An isolated circuit remains impaired even if the original symptom is hidden.", "Connected notification and control functions can still fail, so the affected sequence must be verified.", "Accurate history and repair records support future testing, accountability, and diagnosis."]
    }
  ],
  "exam": [
    {
      id: "lc-exam-01",
      q: "What is the best first step when a practice question contains a qualifier such as first, minimum, or except?",
      options: ["Identify exactly what the qualifier asks before calculating or looking up the answer", "Ignore the qualifier and choose the longest answer", "Search the reference for one isolated word and stop", "Assume the question asks for every possible action"],
      why: "Qualifiers define the task. Restate what is being requested, note the condition and units, decide whether knowledge, calculation, or code navigation is needed, and then verify the selected answer against the whole question.",
      ref: "Independent exam-preparation method · not an official NICET item",
      distractors: ["Answer length does not establish correctness and ignoring the qualifier changes the question.", "A keyword hit must still be read in context with scope, conditions, and exceptions.", "Words such as first or minimum deliberately ask for a narrower answer than every conceivable action."]
    },
    {
      id: "lc-exam-02",
      q: "What is the most useful way to review a missed practice question?",
      options: ["Explain why the best answer fits, why the chosen distractor fails, and where the governing concept is found", "Memorize only the answer letter", "Delete the question so the score rises", "Repeat it immediately until its position is familiar"],
      why: "Durable review connects the condition to a principle or reference and distinguishes the correct answer from plausible distractors. Revisit the concept later with a fresh question so recall is not based on answer position.",
      ref: "Independent exam-preparation method · readiness benchmark, not an official passing rule",
      distractors: ["Answer letters change when choices are shuffled and do not demonstrate understanding.", "Removing missed items hides a weak area instead of improving it.", "Immediate repetition can create short-term position memory without transferable reasoning."]
    }
  ],
  "level-ii": [
    {
      id: "lc-level-ii-01",
      q: "How should Level II preparation relate to the Level I pathway?",
      options: ["It should follow the Level I foundation and expand into broader routine work under limited supervision", "It should replace basic electrical and safety knowledge", "It should be mixed into the first beginner lesson without distinction", "It automatically grants certification after one practice session"],
      why: "Level II builds on Level I knowledge and experience, adding broader installation, maintenance, layout, documentation, coordination, and troubleshooting responsibilities. It is a distinct certification stage, not a substitute for foundations.",
      ref: "Official NICET Fire Alarm Systems Level II content outline",
      distractors: ["Advanced responsibility depends on, rather than removes, electrical and safety fundamentals.", "Keeping the tracks distinct makes prerequisites and certification scope clear to a beginner.", "Certification also depends on NICET's current exam, experience, and application requirements; a study session cannot confer it."]
    },
    {
      id: "lc-level-ii-02",
      q: "Before scheduling a future Level II exam, what should the candidate verify?",
      options: ["The current official content outline, reference editions, exam format, and eligibility requirements", "Only the reference books used by a coworker years ago", "Only the newest NFPA publication regardless of NICET's list", "That every practice question has been memorized by letter"],
      why: "Certification programs and reference editions can change. The official NICET program page and reference list for the scheduled exam determine the current outline, allowed editions, format, and certification requirements.",
      ref: "Official NICET Fire Alarm Systems program page and reference list",
      distractors: ["Older personal experience may not match the current exam basis or rules.", "The newest publication and the edition specified for a scheduled exam are not always the same.", "Memorized answer positions do not establish knowledge, eligibility, or familiarity with the permitted references."]
    }
  ]
};

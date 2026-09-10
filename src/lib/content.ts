export const services = [
  {
    slug: "washing-machine-repair",
    name: "Washing machine",
    short: "Fresh laundry. Zero worries.",
    icon: "washer",
    tag: "Repair & maintenance",
    description:
      "From an unresponsive drum to a machine that won't drain, we help get your laundry routine back on track.",
    issues: [
      "Machine not starting or spinning",
      "Water leakage or drainage problems",
      "Unusual noise and vibration",
      "Error codes and wash-cycle issues",
    ],
    care: "Keep the door seal clean, avoid overloading, and leave the door slightly open after a wash to let the drum dry.",
  },
  {
    slug: "refrigerator-repair",
    name: "Refrigerator",
    short: "Keeping the good things fresh.",
    icon: "fridge",
    tag: "Repair & servicing",
    description:
      "Thoughtful diagnosis and repair for cooling problems, unusual sounds and the everyday issues that interrupt your kitchen.",
    issues: [
      "Fridge or freezer not cooling",
      "Excess frost or water leakage",
      "Unusual noise or frequent cycling",
      "Door seal and temperature problems",
    ],
    care: "Keep air vents clear, check that the door closes properly, and leave the ventilation space recommended by the manufacturer.",
  },
  {
    slug: "ac-repair",
    name: "Air conditioner",
    short: "Comfort, in every season.",
    icon: "ac",
    tag: "Service, repair & installation",
    description:
      "AC cleaning, servicing, installation and fault diagnosis to help your home feel comfortable again.",
    issues: [
      "Weak airflow or reduced cooling",
      "Indoor unit dripping water",
      "Unusual noise or unpleasant odours",
      "Installation and relocation requests",
    ],
    care: "Clean accessible filters according to the manufacturer's instructions and book a service when airflow or cooling changes.",
  },
  {
    slug: "television-repair",
    name: "Television",
    short: "Bring your favourites back.",
    icon: "tv",
    tag: "Diagnosis & repair",
    description:
      "Care for display, sound and power issues, starting with a clear assessment of your television and the available repair options.",
    issues: [
      "No picture or backlight",
      "Sound or connection problems",
      "TV won't power on",
      "Display lines or flickering",
    ],
    care: "Use a soft, dry microfibre cloth on a cool screen. Avoid spraying liquid directly on the display.",
  },
  {
    slug: "microwave-repair",
    name: "Microwave & oven",
    short: "Back to home-cooked happiness.",
    icon: "oven",
    tag: "Diagnosis & repair",
    description:
      "Help with microwave and electric oven faults, so you can get back to the little routines that make a kitchen feel like home.",
    issues: [
      "Appliance not heating",
      "Turntable or control issues",
      "Door latch problems",
      "Unexpected shutdowns",
    ],
    care: "Clean spills after the appliance cools and follow your model's cookware guidance. Leave internal electrical repairs to a technician.",
  },
  {
    slug: "water-purifier-service",
    name: "Water purifier",
    short: "A little care in every glass.",
    icon: "purifier",
    tag: "Service & filter replacement",
    description:
      "Routine purifier servicing, filter replacement and diagnosis based on your model and the manufacturer's maintenance guidance.",
    issues: [
      "Reduced or interrupted water flow",
      "Filter service reminders",
      "Leaks around the unit",
      "Pump or power issues",
    ],
    care: "Follow the filter replacement schedule for your model and water conditions. A service visit can help identify the right replacement parts.",
  },
] as const;
export type Service = (typeof services)[number];

export const faqs = [
  {
    question: "Which appliances do you service?",
    answer:
      "We accept service requests for washing machines, refrigerators, air conditioners, televisions, microwaves, electric ovens and water purifiers. Share your brand and model when booking so we can confirm support and parts availability.",
  },
  {
    question: "How do I book a service?",
    answer:
      "Select Book a service, choose your appliance, and share your contact details, area and preferred date. Once your request is received, the Smart Care team will contact you to confirm availability and the visit details.",
  },
  {
    question: "Will I know the cost before the repair?",
    answer:
      "The technician first checks the appliance and explains the proposed repair, any visit or inspection charge, and the estimated parts and labour cost. Work proceeds after you approve the estimate. Ask for the applicable charges when your visit is confirmed.",
  },
  {
    question: "Can you repair my appliance at home?",
    answer:
      "Many faults can be assessed and repaired at your home. If a repair needs workshop equipment or a replacement part, the team will explain the next steps before proceeding.",
  },
  {
    question: "Do you offer a warranty on repairs?",
    answer:
      "Warranty coverage depends on the repair and the parts used. The team will explain any applicable coverage, duration and exclusions in your estimate or service receipt before you approve the work.",
  },
  {
    question: "Are you an authorised brand service centre?",
    answer:
      "Smart Care is an independent appliance service provider. Brand names identify the appliances customers may request help with and do not imply an affiliation or manufacturer authorisation. For an appliance under manufacturer warranty, check the brand's terms before arranging a repair.",
  },
] as const;

export const guides = [
  {
    slug: "washing-machine-care",
    category: "LAUNDRY CARE",
    title: "Washing machine care and common warning signs",
    description:
      "How to care for your washing machine with the right detergent, sensible loads and drum cleaning, and when leaks or errors need a technician.",
    updatedAt: "2026-09-10",
    headings: [
      "Use the right detergent and dose",
      "Avoid overloading the drum",
      "Clean the door seal and drum",
      "Recognise faults that need a technician",
    ],
    service: "washing-machine-repair",
    icon: "washer",
    paragraphs: [
      "Start with the basics in your appliance manual. Use the recommended detergent and dose for your machine, water conditions and load size. Too much detergent can leave residue rather than making clothes cleaner.",
      "Give clothes room to move. Repeatedly overloading the drum can affect cleaning and cause vibration. Check pockets before each load, and keep loose items out of the drum.",
      "After a wash, wipe accessible moisture from the door seal and allow the drum to air out when it is safe to do so. Run the cleaning cycle at the interval recommended for your model.",
      "If you notice persistent leaking, unusual noise, a burning smell or repeated errors, stop using the appliance and arrange a professional assessment. Do not open electrical panels or attempt internal repairs.",
    ],
  },
  {
    slug: "refrigerator-care",
    category: "KITCHEN CARE",
    title: "Refrigerator care: airflow, seals and cooling",
    description:
      "Everyday refrigerator care for clear air vents, clean door seals and ventilation, plus the cooling and leakage changes to report for repair.",
    updatedAt: "2026-09-10",
    headings: [
      "Keep internal air vents clear",
      "Check the refrigerator door seal",
      "Allow the recommended ventilation space",
      "Report cooling changes and persistent leaks",
    ],
    service: "refrigerator-repair",
    icon: "fridge",
    paragraphs: [
      "A refrigerator works best when cool air can circulate inside it. Avoid packing food tightly against internal vents, and use your model's guidance for storage and temperature settings.",
      "Check the door seal for visible food residue and clean it gently using the method recommended in your manual. Make sure drawers and containers are not stopping the door from closing fully.",
      "Keep the ventilation clearance recommended by the manufacturer around your fridge. Never reach near moving or electrical components while the appliance is connected to power.",
      "A sudden change in noise, persistent water on the floor or a fridge that is no longer cooling deserves a professional assessment. Tell the technician when the problem began and whether the freezer is affected too.",
    ],
  },
  {
    slug: "ac-service-signs",
    category: "HOME COMFORT",
    title: "Signs your AC needs service: cooling, noise and leaks",
    description:
      "Notice the AC cooling, airflow and noise changes that may need servicing. Learn what to check safely and what to tell a technician before a visit.",
    updatedAt: "2026-09-10",
    headings: [
      "Watch for changes in cooling and airflow",
      "Check accessible AC filters",
      "Take indoor water leaks seriously",
      "Prepare your model number and error code",
    ],
    service: "ac-repair",
    icon: "ac",
    paragraphs: [
      "Notice how your air conditioner normally feels and sounds. Changes in airflow, cooling or noise can help a technician understand a developing fault before a visit.",
      "Check accessible filters using the instructions for your model. Dust can restrict airflow, but cleaning methods and intervals differ between appliances. Switch the unit off before routine cleaning.",
      "If the indoor unit is dripping, avoid placing electronics or valuables underneath it and arrange an assessment. Do not attempt to open refrigerant lines or repair internal wiring.",
      "Share the model number, approximate age and any displayed error code with your service request. These details help the team prepare and explain the likely next steps.",
    ],
  },
] as const;
export type Guide = (typeof guides)[number];

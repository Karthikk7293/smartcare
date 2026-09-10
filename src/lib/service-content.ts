import type { Service } from "./content";

type ServiceContent = {
  searchTitle: string;
  linkLabel: string;
  heading: string;
  description: string;
  overview: string;
  preparation: string;
  faq: { question: string; answer: string }[];
};

export const serviceContent: Record<Service["slug"], ServiceContent> = {
  "washing-machine-repair": {
    searchTitle: "Washing Machine Repair",
    linkLabel: "Washing machine repair",
    heading: "Washing machine repair",
    description:
      "Help with spinning, drainage, leaks and wash-cycle faults. Request an assessment and a clear repair estimate.",
    overview:
      "A washing machine that stops halfway through a cycle can have several possible causes. The assessment starts with the symptoms, any displayed error code and the model details. Drainage, door locking, water supply and drum behaviour help the technician narrow down the issue before recommending a repair. Support for a front-load or top-load model and any replacement parts is confirmed when you request service.",
    preparation:
      "Note whether the problem happens while filling, washing, draining or spinning. Share the brand, model, approximate age and error code. Leave enough space to reach the appliance, but do not disconnect hoses or open electrical panels to prepare for the visit.",
    faq: [
      {
        question: "Why is my washing machine not spinning?",
        answer:
          "An unbalanced load, drainage issue, door-lock fault or another component problem can interrupt the spin cycle. Note any error code and when the machine stops. The technician needs to assess the model before confirming the cause or a repair estimate.",
      },
      {
        question:
          "Can I request front-load or top-load washing machine repair?",
        answer:
          "Yes, include whether your machine is front-loading or top-loading, along with the brand and model. The team will confirm support and any relevant parts availability before scheduling the work.",
      },
      {
        question: "What should I share if the machine is leaking?",
        answer:
          "Tell us when the leak appears and where you first see water. Stop using the machine if the leak continues. Avoid touching wet electrical equipment or moving the appliance to inspect its internal connections.",
      },
    ],
  },
  "refrigerator-repair": {
    searchTitle: "Refrigerator Repair",
    linkLabel: "Refrigerator repair",
    heading: "Refrigerator repair",
    description:
      "Help with poor cooling, excess frost, water leaks and unusual noise. Request a fridge assessment and estimate.",
    overview:
      "A refrigerator cooling problem does not automatically mean the same part needs replacing in every appliance. The assessment considers door closure, airflow, temperature behaviour and the symptoms in both the fridge and freezer. Share whether your appliance is single-door, double-door or another configuration so the team can confirm model support and prepare for the visit.",
    preparation:
      "Record the model number, any displayed error and whether the fridge, freezer or both have changed temperature. Mention recent power interruptions or changes in sound. Follow the appliance manual and avoid attempting electrical or refrigerant-system repairs yourself.",
    faq: [
      {
        question: "Why is the fridge not cooling but the freezer still works?",
        answer:
          "Airflow, controls or a defrost-related issue are among the possible causes. The combination of fridge and freezer symptoms helps the technician assess the appliance, but it does not establish a diagnosis on its own.",
      },
      {
        question:
          "Can you assess water leakage or excess frost in a refrigerator?",
        answer:
          "Include the location of the water or frost and when it appears in your request. The assessment can consider door closure, drainage and other model-specific causes before a repair is proposed.",
      },
      {
        question: "Does a refrigerator repair always need gas refilling?",
        answer:
          "No. Reduced cooling has several possible causes. Refrigerant work should follow a professional diagnosis, and any proposed leak repair or charging work should be explained in the estimate.",
      },
    ],
  },
  "ac-repair": {
    searchTitle: "AC Repair & Service",
    linkLabel: "AC repair & service",
    heading: "AC repair & service",
    description:
      "Request AC cleaning, fault assessment or installation. Get help with weak cooling, water leaks and noise.",
    overview:
      "Air conditioner care can involve routine cleaning, fault diagnosis or an installation assessment. Tell us whether you need a regular service, help with a new problem or a relocation. The team checks the model and site requirements before confirming the scope. Cooling, airflow, indoor leakage and reported error codes help guide the assessment rather than assuming every problem needs a refrigerant refill.",
    preparation:
      "Share the indoor and outdoor unit details, the AC capacity if known, and any error code. For installation or relocation, describe access to the intended indoor and outdoor positions. Do not climb to inspect the outdoor unit or open refrigerant connections yourself.",
    faq: [
      {
        question: "Should I book AC service or repair for weak cooling?",
        answer:
          "Weak cooling may be related to maintenance, airflow, settings or a component fault. Describe how the cooling has changed and when the unit was last serviced. The team will discuss the appropriate assessment rather than promise a particular repair in advance.",
      },
      {
        question: "Can I request AC installation or relocation?",
        answer:
          "Yes. Share the appliance model and details about the installation locations. Suitability, access, materials, additional work and charges need to be confirmed after reviewing the site requirements.",
      },
      {
        question: "What should I do if the indoor AC unit is dripping?",
        answer:
          "Keep electronics and valuables away from the affected area and stop using the unit if water could reach electrical equipment. Share when the dripping occurs and arrange an assessment. Avoid opening the unit or clearing internal connections yourself.",
      },
    ],
  },
  "television-repair": {
    searchTitle: "TV Repair",
    linkLabel: "Television repair",
    heading: "Television repair",
    description:
      "Help with no picture, power problems, display lines and sound issues. Share your model for a repair assessment.",
    overview:
      "Television faults can affect the power supply, display, sound or connected inputs. A useful first step is to describe what happens when you switch the TV on: indicator lights, sound, a logo or a briefly visible picture. Support, assessment location and parts availability depend on the exact model. A repair recommendation follows diagnosis and an estimate you can review.",
    preparation:
      "Share the model number and screen size from your records if available. Describe whether the problem occurs on every input or only a connected device. Do not remove a wall-mounted television yourself or open the rear cover to inspect components.",
    faq: [
      {
        question: "Can a TV with sound but no picture be repaired?",
        answer:
          "Some faults that cause this symptom can be repaired, but the cause and parts availability depend on the model. Share whether any image appears briefly at startup. The technician will explain the options after assessment.",
      },
      {
        question:
          "Do lines on the screen always mean the panel must be replaced?",
        answer:
          "Not every display symptom has the same cause. Describe whether the lines appear across all inputs and menus. A technician needs to check the appliance before advising whether a panel or another repair is appropriate.",
      },
      {
        question: "Will the television need to go to a workshop?",
        answer:
          "That depends on the fault, access and equipment needed. The team will explain whether an initial home assessment or workshop work is suitable and agree the next steps with you.",
      },
    ],
  },
  "microwave-repair": {
    searchTitle: "Microwave & Oven Repair",
    linkLabel: "Microwave & oven repair",
    heading: "Microwave & oven repair",
    description:
      "Assessment for heating, controls, turntable and door-latch faults. Request repair advice and an estimate.",
    overview:
      "Microwaves and electric ovens use different heating systems, so the model and appliance type matter when requesting a repair. Explain whether the controls respond, the appliance starts and the heating changes during a cycle. A door-latch, turntable or shutdown symptom can help guide diagnosis. The team confirms model support and explains any proposed work before proceeding.",
    preparation:
      "Have the brand and model available, and describe the setting or cycle when the issue happens. Stop using an appliance with a damaged door, visible burning or repeated sparking. Internal microwave components can remain dangerous after unplugging, so never open the casing to investigate.",
    faq: [
      {
        question:
          "What information helps with a microwave that runs but does not heat?",
        answer:
          "Share the model and whether the display, fan and turntable appear to operate normally. Do not test internal components or remove the cover. An assessment is needed to identify the cause and appropriate repair.",
      },
      {
        question: "Do you accept electric oven service requests?",
        answer:
          "Yes. Specify that the appliance is an electric oven and include the model and symptoms. Support, replacement parts and the assessment arrangements are confirmed with the team.",
      },
      {
        question: "Should I keep using a microwave with a damaged door?",
        answer:
          "Stop using it and arrange a professional assessment. Do not attempt to adjust the latch or bypass door mechanisms. Include a description of the damage when you contact the team.",
      },
    ],
  },
  "water-purifier-service": {
    searchTitle: "Water Purifier Service",
    linkLabel: "Water purifier service",
    heading: "Water purifier service",
    description:
      "Request filter replacement or assessment for reduced flow, leaks and pump faults. Share your purifier model.",
    overview:
      "Water purifier maintenance depends on the filtration system, its usage and the manufacturer's schedule. Share whether the unit uses RO, UV, UF or a combination, if you know. The team can assess reduced flow, visible leaks and service reminders, then discuss suitable parts or maintenance for the model. Filter replacement alone should not be presented as a guarantee of water quality.",
    preparation:
      "Share the purifier model, any service reminder and the date of the last filter replacement if known. Describe whether the issue is continuous or intermittent. Follow the manufacturer's guidance if the unit reports a fault, and do not bypass filters or warning systems.",
    faq: [
      {
        question: "How often should water purifier filters be replaced?",
        answer:
          "Follow the schedule for your model and the manufacturer's guidance for usage and water conditions. A visible service reminder or change in flow can be a reason to request an assessment, but there is no single replacement interval for every purifier.",
      },
      {
        question: "Can I request service for an RO or UV water purifier?",
        answer:
          "Share the brand, model and filtration type if known. The team will confirm model support and the availability of compatible filters or components before agreeing the work.",
      },
      {
        question: "What can cause reduced water flow from a purifier?",
        answer:
          "Supply conditions, a filter that needs attention or a component issue are possible causes. Describe the change and any warning displayed. The assessment establishes the relevant maintenance or repair for your appliance.",
      },
    ],
  },
};

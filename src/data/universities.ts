import type { Course } from './courses';

export type UniversityOption = {
  university: string;
  location: string;
  annualFeeKES: string;
  notes: string;
};

const byCourse: Record<string, UniversityOption[]> = {
  'Computer Science': [
    { university: 'University of Nairobi', location: 'Nairobi', annualFeeKES: 'KES 180,000 - 320,000', notes: 'Strong computing and research ecosystem.' },
    { university: 'Jomo Kenyatta University of Agriculture and Technology (JKUAT)', location: 'Juja', annualFeeKES: 'KES 150,000 - 260,000', notes: 'Popular for engineering and tech programs.' },
    { university: 'Strathmore University', location: 'Nairobi', annualFeeKES: 'KES 450,000 - 780,000', notes: 'Private option with strong industry links.' },
  ],
  'Software Engineering': [
    { university: 'KCA University', location: 'Nairobi', annualFeeKES: 'KES 220,000 - 420,000', notes: 'Known for practical software training.' },
    { university: 'USIU-Africa', location: 'Nairobi', annualFeeKES: 'KES 500,000 - 900,000', notes: 'Modern labs and international orientation.' },
    { university: 'Dedan Kimathi University of Technology', location: 'Nyeri', annualFeeKES: 'KES 140,000 - 250,000', notes: 'Public option with strong technical focus.' },
  ],
  Law: [
    { university: 'University of Nairobi', location: 'Nairobi', annualFeeKES: 'KES 220,000 - 380,000', notes: 'One of the oldest and most competitive law schools.' },
    { university: 'Kenyatta University', location: 'Nairobi', annualFeeKES: 'KES 170,000 - 300,000', notes: 'Established law faculty with broad intake.' },
    { university: 'Strathmore University', location: 'Nairobi', annualFeeKES: 'KES 550,000 - 980,000', notes: 'Private law school with strong bar prep reputation.' },
  ],
  Nursing: [
    { university: 'Kenyatta University', location: 'Nairobi', annualFeeKES: 'KES 160,000 - 280,000', notes: 'Large nursing program and teaching hospital exposure.' },
    { university: 'Moi University', location: 'Eldoret', annualFeeKES: 'KES 150,000 - 260,000', notes: 'Strong health sciences background.' },
    { university: 'Amref International University', location: 'Nairobi', annualFeeKES: 'KES 280,000 - 520,000', notes: 'Specialized private health sciences institution.' },
  ],
};

const byCategory: Record<Course['category'], UniversityOption[]> = {
  STEM: [
    { university: 'University of Nairobi', location: 'Nairobi', annualFeeKES: 'KES 160,000 - 320,000', notes: 'Wide range of STEM programs.' },
    { university: 'JKUAT', location: 'Juja', annualFeeKES: 'KES 140,000 - 280,000', notes: 'Known for engineering and technology.' },
    { university: 'Dedan Kimathi University of Technology', location: 'Nyeri', annualFeeKES: 'KES 120,000 - 240,000', notes: 'Affordable public STEM-focused option.' },
  ],
  Business: [
    { university: 'University of Nairobi', location: 'Nairobi', annualFeeKES: 'KES 150,000 - 300,000', notes: 'Strong commerce and finance faculty.' },
    { university: 'KCA University', location: 'Nairobi', annualFeeKES: 'KES 200,000 - 420,000', notes: 'Popular for accounting and business tracks.' },
    { university: 'Strathmore University', location: 'Nairobi', annualFeeKES: 'KES 500,000 - 900,000', notes: 'High-cost private option with strong networks.' },
  ],
  Arts: [
    { university: 'Kenyatta University', location: 'Nairobi', annualFeeKES: 'KES 130,000 - 240,000', notes: 'Broad arts and media options.' },
    { university: 'Daystar University', location: 'Nairobi / Athi River', annualFeeKES: 'KES 250,000 - 520,000', notes: 'Known for communication and media studies.' },
    { university: 'Technical University of Kenya', location: 'Nairobi', annualFeeKES: 'KES 140,000 - 280,000', notes: 'Good design and creative technology blend.' },
  ],
  Health: [
    { university: 'University of Nairobi', location: 'Nairobi', annualFeeKES: 'KES 220,000 - 500,000', notes: 'Highly competitive health programs.' },
    { university: 'Moi University', location: 'Eldoret', annualFeeKES: 'KES 160,000 - 320,000', notes: 'Strong clinical training links.' },
    { university: 'Amref International University', location: 'Nairobi', annualFeeKES: 'KES 280,000 - 560,000', notes: 'Private specialist in health sciences.' },
  ],
  Law: [
    { university: 'University of Nairobi', location: 'Nairobi', annualFeeKES: 'KES 220,000 - 380,000', notes: 'Longstanding law training track.' },
    { university: 'Kenyatta University', location: 'Nairobi', annualFeeKES: 'KES 170,000 - 300,000', notes: 'Solid public law option.' },
    { university: 'Strathmore University', location: 'Nairobi', annualFeeKES: 'KES 550,000 - 980,000', notes: 'Premium private law school.' },
  ],
  Education: [
    { university: 'Kenyatta University', location: 'Nairobi', annualFeeKES: 'KES 120,000 - 220,000', notes: 'One of the largest teacher training centers.' },
    { university: 'Egerton University', location: 'Njoro', annualFeeKES: 'KES 110,000 - 210,000', notes: 'Strong education and curriculum tracks.' },
    { university: 'Maseno University', location: 'Kisumu', annualFeeKES: 'KES 110,000 - 220,000', notes: 'Good regional option for education degrees.' },
  ],
};

export function getKenyanUniversities(course: Course): UniversityOption[] {
  return byCourse[course.name] ?? byCategory[course.category];
}

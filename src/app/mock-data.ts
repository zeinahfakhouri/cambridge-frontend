import { TrainingCenter, Trainer } from './training.model';
export const TRAINING_CENTERS: TrainingCenter[] = [
{
id: 1,
name: 'Cambridge Center',
location: 'Amman',
description:'Accredited training center offering international language and professional programs.',
accreditationStatus: 'Accredited',
accreditationDate: '2025-01-15'
},

{
id: 2,
name: 'Cambridge Academy',
location: 'Amman',
description: 'Specialized center for corporate skills, management, and academic preparation.',
accreditationStatus: 'Accredited',
accreditationDate: '2025-03-10'
},

{
id: 3,
name: 'Cambridge Training Hub ',
location: 'Irbid',
description: 'Northern regional center providing accredited vocational and language courses.',
accreditationStatus: 'Active',
accreditationDate: '2024-11-20'
},
{
id: 4,
name: 'Cambridge Institute',
location: 'Zarqa',
description: 'Training institute focusing on career readiness and certified workshops.',
accreditationStatus: 'Inactive',
accreditationDate: '2023-08-05'
},
{
id: 5,
name: 'Cambridge Center',
location: 'Aqaba',
description: 'Southern accredited center serving hospitality, business, and language learners.',
accreditationStatus: 'Active',
accreditationDate: '2025-06-01'
},
{
id: 6,
name: 'Cambridge Learning Center',
location: 'Al-Salt',
description: 'Community training center currently undergoing accreditation renewal.',
accreditationStatus: 'Inactive',
accreditationDate: '2023-02-18'
}
];


export const TRAINERS: Trainer[] = [
{
id: 1,
name: 'Lina Mansour',
specialization: 'Business English & IELTS',
trainingCenterId: 1,
accreditationStatus: 'Active',
accreditationDate: '2025-02-01'
},
{
id: 2,
name: 'Tariq Haddad',
specialization: 'IT & Digital Skills',
trainingCenterId: 2,
accreditationStatus: 'Active',
accreditationDate: '2025-04-15'
},
{
id: 3,
name: 'Nadia Al-Khaled',
specialization: 'Corporate Soft Skills',
trainingCenterId: 3,
accreditationStatus: 'Active',
accreditationDate: '2025-01-25',
},
{
id: 4,
name: 'Omar Saleh',
specialization: 'Project Management',
trainingCenterId: 1,
accreditationStatus: 'Inactive',
accreditationDate: '2024-05-10'
},
{
id: 5,
name: 'Rami Qasem',
specialization: 'Academic & General English',
trainingCenterId: 4,
accreditationStatus: 'Active',
accreditationDate: '2024-09-14'
},
{
id: 6,
name: 'Huda Nasser',
specialization: 'Customer Service & Leadership',
trainingCenterId: 5,
accreditationStatus: 'Active',
accreditationDate: '2025-07-08'
}
];

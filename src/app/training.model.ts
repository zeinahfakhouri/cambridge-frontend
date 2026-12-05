export interface TrainingCenter {
id: number;
name: string;
location: string;
description: string;
accreditationStatus: string;
accreditationDate: string;
}

export interface Trainer {
id: number;
name: string;
specialization: string;
trainingCenterId: number;
accreditationStatus: string;
accreditationDate: string;
}

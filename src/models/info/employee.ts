import { IPerson } from "../basic";

export interface IEmployee {
    id: number
    phoneNumber: string;
    personalNumber: number | null;
    person: IPerson | undefined;
    stateId: number | null;
    message: string
}

export interface IEmployeeList extends IEmployee {
    state: string
}

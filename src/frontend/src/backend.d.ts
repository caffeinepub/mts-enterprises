import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface GeneralMessage {
    name: string;
    email: string;
    message: string;
    phone: string;
}
export interface CorporateInquiry {
    monthlyCabReq: bigint;
    contactName: string;
    email: string;
    companyName: string;
    phone: string;
    pickupLocations: Array<string>;
}
export interface BookingRequest {
    serviceType: string;
    contact: string;
    dropoffLocation: string;
    date: string;
    name: string;
    pickupLocation: string;
}
export interface backendInterface {
    getAllBookingRequests(): Promise<Array<BookingRequest>>;
    getAllCorporateInquiries(): Promise<Array<CorporateInquiry>>;
    getAllGeneralMessages(): Promise<Array<GeneralMessage>>;
    submitBookingRequest(request: BookingRequest): Promise<bigint>;
    submitCorporateInquiry(inquiry: CorporateInquiry): Promise<bigint>;
    submitGeneralMessage(message: GeneralMessage): Promise<bigint>;
}

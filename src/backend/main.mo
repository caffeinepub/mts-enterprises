import Map "mo:core/Map";
import Iter "mo:core/Iter";
import Array "mo:core/Array";
import Order "mo:core/Order";

actor {
  module CorporateInquiry {
    public type CorporateInquiry = {
      companyName : Text;
      contactName : Text;
      email : Text;
      phone : Text;
      monthlyCabReq : Nat;
      pickupLocations : [Text];
    };

    public func compare(a : CorporateInquiry, b : CorporateInquiry) : Order.Order {
      Text.compare(a.companyName, b.companyName);
    };
  };

  module GeneralMessage {
    public type GeneralMessage = {
      name : Text;
      email : Text;
      phone : Text;
      message : Text;
    };

    public func compare(a : GeneralMessage, b : GeneralMessage) : Order.Order {
      Text.compare(a.name, b.name);
    };
  };

  module BookingRequest {
    public type BookingRequest = {
      name : Text;
      contact : Text;
      serviceType : Text;
      date : Text;
      pickupLocation : Text;
      dropoffLocation : Text;
    };

    public func compare(a : BookingRequest, b : BookingRequest) : Order.Order {
      Text.compare(a.name, b.name);
    };
  };

  type CorporateInquiry = CorporateInquiry.CorporateInquiry;
  type GeneralMessage = GeneralMessage.GeneralMessage;
  type BookingRequest = BookingRequest.BookingRequest;

  let corporateInquiries = Map.empty<Nat, CorporateInquiry>();
  let generalMessages = Map.empty<Nat, GeneralMessage>();
  let bookingRequests = Map.empty<Nat, BookingRequest>();

  var corporateInquiryCounter = 0;
  var generalMessageCounter = 0;
  var bookingRequestCounter = 0;

  // Corporate Inquiries
  public shared ({ caller }) func submitCorporateInquiry(inquiry : CorporateInquiry) : async Nat {
    let id = corporateInquiryCounter;
    corporateInquiries.add(id, inquiry);
    corporateInquiryCounter += 1;
    id;
  };

  public query ({ caller }) func getAllCorporateInquiries() : async [CorporateInquiry] {
    corporateInquiries.values().toArray().sort();
  };

  // General Messages
  public shared ({ caller }) func submitGeneralMessage(message : GeneralMessage) : async Nat {
    let id = generalMessageCounter;
    generalMessages.add(id, message);
    generalMessageCounter += 1;
    id;
  };

  public query ({ caller }) func getAllGeneralMessages() : async [GeneralMessage] {
    generalMessages.values().toArray().sort();
  };

  // Booking Requests
  public shared ({ caller }) func submitBookingRequest(request : BookingRequest) : async Nat {
    let id = bookingRequestCounter;
    bookingRequests.add(id, request);
    bookingRequestCounter += 1;
    id;
  };

  public query ({ caller }) func getAllBookingRequests() : async [BookingRequest] {
    bookingRequests.values().toArray().sort();
  };
};

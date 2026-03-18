import Runtime "mo:core/Runtime";
import Array "mo:core/Array";
import Order "mo:core/Order";
import Iter "mo:core/Iter";
import Text "mo:core/Text";
import Map "mo:core/Map";
import Time "mo:core/Time";

actor {
  type Contact = {
    name : Text;
    email : Text;
    message : Text;
    timestamp : Int;
  };

  type ChatMessage = {
    userMessage : Text;
    botReply : Text;
    timestamp : Int;
  };

  let contacts = Map.empty<Int, Contact>();
  let chatHistory = Map.empty<Int, ChatMessage>();

  module Contact {
    public func compare(a : Contact, b : Contact) : Order.Order {
      Int.compare(a.timestamp, b.timestamp);
    };
  };

  module ChatMessage {
    public func compare(a : ChatMessage, b : ChatMessage) : Order.Order {
      Int.compare(a.timestamp, b.timestamp);
    };
  };

  public shared ({ caller }) func addContact(name : Text, email : Text, message : Text) : async Int {
    let timestamp = Time.now();
    let contact : Contact = {
      name;
      email;
      message;
      timestamp;
    };
    contacts.add(timestamp, contact);
    timestamp;
  };

  public shared ({ caller }) func addChat(userMessage : Text) : async ChatMessage {
    let botReply = switch (userMessage.toLower().trim(#char ' ')) {
      case ("what are your skills?") { "I have experience in Rust, Python, JavaScript, and Motoko. I also work with web frameworks and cloud technologies." };
      case ("tell me about your projects") {
        "I've worked on web applications, blockchain solutions, and AI projects. Check out my GitHub for more details!";
      };
      case ("where did you study?") { "I studied Computer Science at a top university, focusing on software engineering and machine learning." };
      case ("how can I contact you?") { "You can reach me via email at kanishka@example.com or through the contact form on my portfolio." };
      case (_) { "I'm sorry, I didn't understand that. Please ask about my skills, projects, education, or contact info." };
    };

    let timestamp = Time.now();
    let chatMessage : ChatMessage = {
      userMessage;
      botReply;
      timestamp;
    };
    chatHistory.add(timestamp, chatMessage);
    chatMessage;
  };

  public query ({ caller }) func getAllChats() : async [ChatMessage] {
    chatHistory.values().toArray().sort();
  };

  public query ({ caller }) func getAllContacts() : async [Contact] {
    contacts.values().toArray().sort();
  };
};

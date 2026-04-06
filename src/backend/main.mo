import Map "mo:core/Map";
import Text "mo:core/Text";
import Array "mo:core/Array";
import Iter "mo:core/Iter";
import Runtime "mo:core/Runtime";
import Order "mo:core/Order";

actor {
  type ProductCategory = {
    #women;
    #men;
    #accessories;
  };

  module ProductCategory {
    public func toText(category : ProductCategory) : Text {
      switch (category) {
        case (#women) { "Women" };
        case (#men) { "Men" };
        case (#accessories) { "Accessories" };
      };
    };
  };

  type Product = {
    id : Text;
    name : Text;
    category : ProductCategory;
    price : Nat;
    description : Text;
    imageUrl : Text;
  };

  module Product {
    public func compare(product1 : Product, product2 : Product) : Order.Order {
      Text.compare(product1.name, product2.name);
    };
  };

  let products = Map.empty<Text, Product>();

  public query ({ caller }) func getProduct(id : Text) : async Product {
    switch (products.get(id)) {
      case (null) { Runtime.trap("Product does not exist.") };
      case (?product) { product };
    };
  };

  public query ({ caller }) func getAllProducts() : async [Product] {
    products.values().toArray().sort();
  };

  public query ({ caller }) func getProductsByCategory(category : ProductCategory) : async [Product] {
    products.values().filter(func(product) { product.category == category }).toArray().sort();
  };

  public query ({ caller }) func getAllWomenProducts() : async [Product] {
    products.values().filter(func(product) { product.category == #women }).toArray().sort();
  };

  public query ({ caller }) func getAllMenProducts() : async [Product] {
    products.values().filter(func(product) { product.category == #men }).toArray().sort();
  };

  public query ({ caller }) func getAllAccessories() : async [Product] {
    products.values().filter(func(product) { product.category == #accessories }).toArray().sort();
  };

  // Newsletter
  let newsletterSubscribers = Map.empty<Text, ()>();

  public shared ({ caller }) func subscribeToNewsletter(email : Text) : async () {
    if (newsletterSubscribers.containsKey(email)) {
      Runtime.trap("You are already subscribed to the newsletter.");
    };
    newsletterSubscribers.add(email, ());
  };

  public query ({ caller }) func getNewsletterSubscribers() : async [Text] {
    newsletterSubscribers.keys().toArray();
  };

  // Seed sample products
  public shared ({ caller }) func seedProducts() : async () {
    products.add("1", {
      id = "1";
      name = "Elegant Dress";
      category = #women;
      price = 100;
      description = "A beautiful dress for any occasion.";
      imageUrl = "https://example.com/dress.jpg";
    });

    products.add("2", {
      id = "2";
      name = "Classic T-Shirt";
      category = #men;
      price = 30;
      description = "A timeless t-shirt for everyday comfort.";
      imageUrl = "https://example.com/t-shirt.jpg";
    });

    products.add("3", {
      id = "3";
      name = "Leather Handbag";
      category = #accessories;
      price = 180;
      description = "A luxurious leather handbag to complete your look.";
      imageUrl = "https://example.com/handbag.jpg";
    });

    products.add("4", {
      id = "4";
      name = "Summer Skirt";
      category = #women;
      price = 90;
      description = "A breezy skirt for summer days.";
      imageUrl = "https://example.com/skirt.jpg";
    });
  };
};

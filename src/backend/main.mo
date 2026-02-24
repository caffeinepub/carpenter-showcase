import Map "mo:core/Map";
import List "mo:core/List";
import Runtime "mo:core/Runtime";
import Order "mo:core/Order";
import Iter "mo:core/Iter";
import Nat "mo:core/Nat";
import Principal "mo:core/Principal";
import Text "mo:core/Text";

actor {
  type Product = {
    id : Nat;
    name : Text;
    description : Text;
    minPrice : Nat;
    maxPrice : Nat;
    category : Text;
    imageUrls : [Text];
  };

  module Product {
    public func compareByPrice(product1 : Product, product2 : Product) : Order.Order {
      switch (Nat.compare(product1.minPrice, product2.minPrice)) {
        case (#equal) { Text.compare(product1.name, product2.name) };
	      case (order) { order };
      };
    };
  };

  var nextProductId = 1;
  let products = List.empty<Product>();
  let userBudgets = Map.empty<Principal, Nat>();
  let userCarts = Map.empty<Principal, List.List<Product>>();

  public shared ({ caller }) func addProduct(name : Text, description : Text, minPrice : Nat, maxPrice : Nat, category : Text, imageUrls : [Text]) : async () {
    let product : Product = {
      id = nextProductId;
      name;
      description;
      minPrice;
      maxPrice;
      category;
      imageUrls;
    };
    nextProductId += 1;
    products.add(product);
  };

  public shared ({ caller }) func setBudget(amount : Nat) : async () {
    userBudgets.add(caller, amount);
  };

  public shared ({ caller }) func addToCart(productId : Nat) : async () {
    let product = products.find(func(p) { p.id == productId });
    switch (product) {
      case (null) { Runtime.trap("Product not found") };
      case (?prod) {
        let currentCart = switch (userCarts.get(caller)) {
          case (null) { List.empty<Product>() };
          case (?cart) { cart };
        };
        currentCart.add(prod);
        userCarts.add(caller, currentCart);
      };
    };
  };

  public shared ({ caller }) func removeFromCart(productId : Nat) : async () {
    switch (userCarts.get(caller)) {
      case (null) { Runtime.trap("Cart is empty") };
      case (?cart) {
        let filteredCart = cart.filter(func(p) { p.id != productId });
        userCarts.add(caller, filteredCart);
      };
    };
  };

  public query ({ caller }) func getCart() : async {
    items : [Product];
    totalCost : Nat;
    budget : Nat;
    remainingBudget : Int;
    isAffordable : Bool;
  } {
    let cart = switch (userCarts.get(caller)) {
      case (null) { List.empty<Product>() };
      case (?c) { c };
    };
    let totalCost = cart.toArray().foldLeft(0, func(acc, item) { acc + item.minPrice });
    let budget = switch (userBudgets.get(caller)) {
      case (null) { 0 };
      case (?b) { b };
    };
    {
      items = cart.toArray();
      totalCost;
      budget;
      remainingBudget = budget - totalCost;
      isAffordable = totalCost <= budget;
    };
  };

  public query ({ caller }) func getAllProducts() : async [Product] {
    products.values().toArray();
  };

  public query ({ caller }) func getProductsByBudget() : async {
    affordable : [Product];
    midRange : [Product];
    expensive : [Product];
  } {
    let budget = switch (userBudgets.get(caller)) {
      case (null) { 0 };
      case (?b) { b };
    };
    let affordable = products.filter(func(p) { p.maxPrice <= budget });
    let midRange = products.filter(func(p) { p.minPrice <= budget and p.maxPrice > budget });
    let expensive = products.filter(func(p) { p.minPrice > budget });

    {
      affordable = affordable.toArray();
      midRange = midRange.toArray();
      expensive = expensive.toArray();
    };
  };
};

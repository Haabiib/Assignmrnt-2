// FoodNow একটি food delivery app, যা একজন কাস্টমারের এলাকার সবচেয়ে ভালো রেটিং পাওয়া রেস্টুরেন্ট হাইলাইট করতে চায়। রেস্টুরেন্টের তথ্য একটি Array of Object হিসেবে সংরক্ষণ করা হয়েছে, যেখানে প্রতিটি Object-এ name এবং একটি rating থাকবে।
// তোমার কাজ হলো এমন একটি ফাংশন লেখা যা সবচেয়ে বেশি rating পাওয়া রেস্টুরেন্টের নাম খুঁজে বের করে সেটি Uppercase করে Return করবে।


function topRatedRestaurant(restaurants) {
    
    if(Array.isArray(restaurants) === false || restaurants.length === 0){
        return "Invalid"
    }

    let topRated = restaurants[0];

    for(let restaurant of restaurants){
        if(restaurant.rating > topRated.rating){
            topRated = restaurant;    
        }
    }
    return topRated.name.toUpperCase();
}
// একটি অ্যাপার্টমেন্ট বিল্ডিং এর স্মার্ট এলিভেটরের সর্বোচ্চ নিরাপদ ওজন সীমা ৪০০ কেজি। দরজা বন্ধ হওয়ার আগে, এলিভেটরের সেন্সর ভেতরে দাঁড়ানো প্রতিটি মানুষের ওজন একটি Array আকারে রিড করে, এবং একটি ফাংশনকে ঠিক করতে হবে এটা চলা নিরাপদ কিনা।


function isElevatorSafe(weights) {
    
    if (Array.isArray(weights) === false) {
        return "Invalid";
   }

    let total_weight = 0;
   
    for(let i = 0; i< weights.length; i++){
        total_weight = total_weight + weights[i];
    }
    
    if(total_weight <= 400){
        return true
    }else{
        return false
    }
} 
console.log(isElevatorSafe([]));

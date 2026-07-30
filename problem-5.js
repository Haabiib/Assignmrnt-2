// DevWatch একটি backend monitoring dashboard, যা একটি service-এর সাম্প্রতিক কয়েকটি API request-এর response time (মিলিসেকেন্ডে) একটি array-তে লগ করে। একজন Junior Developer average response time বের করার জন্য একটি function লিখেছে, যাতে টিম বুঝতে পারে API ধীর হয়ে যাচ্ছে কিনা — কিন্তু function-এ একাধিক bug আছে, তাই এটা ভুল ফলাফল দিচ্ছে।
// তোমার কাজ হলো সব bug খুঁজে বের করে ঠিক করা, যাতে সব sample test case এ সঠিক Output আসে। ফাংশনের নাম পরিবর্তন করা যাবে না।


function averageResponseTime(times) {
 if (Array.isArray(times) === false) {
        return "Invalid";
   }

   if (times.length === 0) {
        return "Invalid";
    }

    for(let i = 0; i < times.length; i++) {
        if (typeof times[i] !== "number")
        {
            return "Invalid";
        }
    }

 let total = 0;
    for (let i = 0; i < times.length; i++) {
        total = total + times[i];
    }

  return total /times.length;
}

console.log(averageResponseTime(0, 3));
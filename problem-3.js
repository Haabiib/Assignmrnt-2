// PromptPal, একটি AI writing assistant app, প্রতিদিন প্রতিটি ইউজারকে ৫০০ free token দেয়। এর বেশি ব্যবহার করলে অতিরিক্ত ব্যবহারের জন্য চার্জ করা হয় — এবং app টি চায় এমন একটি function যা স্বয়ংক্রিয়ভাবে বিল হিসাব করবে।


function calculateAiCost(tokensUsed) {
 
 if(typeof tokensUsed !== "number" || tokensUsed < 0){
    return "Invalid"
 }

 if(tokensUsed <= 500){
    return 0;
 }

 let tokenLeft = tokensUsed - 500;
 let extra = Math.floor(tokenLeft / 100);
 let rate = extra * 5;
 
 return rate;

 
}


// ২০২৬ FIFA World Cup-এর Group Stage চলছে। প্রতিটি ম্যাচ শেষে FIFA-এর Automated Result System দুই দলের গোল সংখ্যা গ্রহণ করে এবং ম্যাচের ফলাফল প্রকাশ করে।
// তোমার কাজ হলো এমন একটি Function তৈরি করা যা Team A এবং Team B-এর গোল সংখ্যা দেখে ম্যাচের ফলাফল নির্ধারণ করবে।




function matchWinner(teamAGoals, teamBGoals) {
    
    if(typeof teamAGoals !== "number" || typeof teamBGoals !== "number"){
        return "Invalid"
    }


    if(teamAGoals > teamBGoals){
        return "Team A Won";
    }else if(teamAGoals < teamBGoals){
        return "Team B Won";
    }else{
        return "Draw";
    }
}
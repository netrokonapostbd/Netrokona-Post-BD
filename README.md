# Netrokona Post BD — চালু করার নিয়ম
1. console.firebase.google.com → Add project (ফ্রি Spark প্ল্যান)।
2. Project settings → Web app (</>) যোগ করুন → config টি config.js এ বসান।
3. Authentication → Sign-in method → Email/Password চালু করুন।
4. Firestore Database তৈরি করুন → Rules ট্যাবে firestore.rules এর সব লেখা পেস্ট → Publish।
5. Authentication → Users → Add user (আপনার ইমেইল)। UID কপি করুন।
6. Firestore → Start collection `users` → Document ID = সেই UID → name (string), role (string) = super
7. GitHub-এ নতুন Public repository বানিয়ে সব ফাইল আপলোড করুন → Settings → Pages → main।
8. Authentication → Settings → Authorized domains এ আপনার username.github.io যোগ করুন।

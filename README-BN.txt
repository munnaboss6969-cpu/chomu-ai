CHOMU AI — ফোন দিয়ে শুরু করার নির্দেশনা

এই ZIP-এ CHOMU AI-এর প্রথম PWA prototype আছে।
এটি এখনো পূর্ণ AI নয়। Chat-এ demo reply দেখায় এবং Chrome-এর voice input সমর্থন থাকলে microphone দিয়ে কথা লিখে নিতে পারে।

ফোন দিয়ে কীভাবে ব্যবহার করবেন:
1. ZIP ফাইলটি ডাউনলোড করে Extract করুন।
2. সব ফাইল একটি GitHub repository-তে আপলোড করুন, অথবা মোবাইল ব্রাউজার-সমর্থিত কোনো online coding workspace-এ খুলুন।
3. PWA ইনস্টল করতে ওয়েবসাইটটি HTTPS-এ publish করতে হবে।
4. Chrome-এ প্রকাশিত সাইট খুলে browser menu থেকে "Add to Home screen" / "Install app" বেছে নিন।

গুরুত্বপূর্ণ:
- শুধু index.html ফাইল সরাসরি খুললে PWA install/service worker কাজ নাও করতে পারে।
- বাস্তব AI যুক্ত করতে backend ও API key দরকার হবে। API key কখনো app.js বা public repository-তে রাখবেন না।
- অচেনা কারও সঙ্গে API key, password বা ব্যক্তিগত তথ্য শেয়ার করবেন না।
- এই prototype কোনো message server-এ পাঠায় না; demo response আপনার ডিভাইসেই তৈরি হয়।
- Microphone permission চাইলে শুধু নিজের ইচ্ছায় অনুমতি দিন।

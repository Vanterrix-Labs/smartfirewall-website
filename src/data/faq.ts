// Generated word for word from faqGroups in the app's InfoContent.kt by scripts/faq-from-app.py. Don't edit by hand.
export const faqGroups: { title: string; items: { question: string; answer: string }[] }[] = [
  {
    "title": "How it works",
    "items": [
      {
        "question": "What does Smart Firewall do?",
        "answer": "It switches off internet access for the apps you choose, on Wi-Fi and mobile data, while Firewall protection is on. Every other app keeps working normally. That's all it does."
      },
      {
        "question": "Does it protect me from hackers, viruses or malware?",
        "answer": "No. Smart Firewall is not an antivirus or security suite. It does not scan apps, detect threats, filter websites, or block ads and trackers inside apps you allow. It only stops the apps you select from using the internet."
      },
      {
        "question": "Why is it called a firewall?",
        "answer": "A firewall controls which programs can use the network. Smart Firewall does that for each app on your phone: an app is either allowed online or blocked."
      },
      {
        "question": "Is Smart Firewall a VPN? Does it hide my IP address?",
        "answer": "No. It uses Android's VPN feature only to block apps, on your phone. It does not hide your IP address, change your location or encrypt your traffic, and there is no VPN server."
      },
      {
        "question": "Does my traffic go through your servers?",
        "answer": "No. We have no servers. Traffic from blocked apps is dropped on your phone, and every other app connects normally."
      },
      {
        "question": "Why does Android ask me to allow a VPN connection?",
        "answer": "Android requires your permission before any app can use its VPN feature. Smart Firewall needs it to block the apps you select."
      },
      {
        "question": "Why do I see a key icon and a notification?",
        "answer": "Android shows them whenever a VPN is active, so you always know. They mean Firewall protection is on."
      },
      {
        "question": "Can I use another VPN at the same time?",
        "answer": "No. Android allows one VPN at a time. Turning on another VPN turns Firewall protection off, and turning Firewall protection on disconnects the other VPN."
      },
      {
        "question": "Will a blocked app still show notifications?",
        "answer": "Sometimes. Many apps receive notifications through Google Play services, which Smart Firewall does not block, so short notifications can still arrive. Opening the app to load anything new will not work."
      },
      {
        "question": "Can I let an app online only while I use my phone?",
        "answer": "Yes. Tap the chip next to a selected app and turn on Allow while the screen is on. The app is blocked only while the screen is off, so it can't use data in the background. Its messages may arrive late. This works on the Free plan."
      },
      {
        "question": "Why can't I block some apps?",
        "answer": "Core Android components and apps that share a network identity with them can't be blocked separately. They are marked Unavailable."
      },
      {
        "question": "Does it use much battery?",
        "answer": "It is designed to use little. Blocked traffic is dropped on your phone, and apps you have not selected bypass the VPN entirely. Battery use still depends on your phone and how many apps you block."
      },
      {
        "question": "Does it work without an internet connection?",
        "answer": "Yes. Smart Firewall never needs the internet, except for Google Play to sell or restore Pro, and Google Drive if you turn on sync."
      }
    ]
  },
  {
    "title": "Keeping protection on",
    "items": [
      {
        "question": "Will protection come back after I restart my phone?",
        "answer": "Yes. If Firewall protection was on when the phone shut down, it resumes automatically. If you turned it off, it stays off."
      },
      {
        "question": "Protection turned itself off. Why?",
        "answer": "Usually another VPN app took over, or your phone's battery saver closed Smart Firewall. Turn it back on, set Smart Firewall's battery usage to Unrestricted (No restrictions on Xiaomi), and on Xiaomi phones also allow Autostart."
      },
      {
        "question": "Can I use Always-on VPN?",
        "answer": "Yes. Choose Smart Firewall in Settings > Network & internet > VPN and turn on Always-on VPN. Leave \"Block connections without VPN\" off: with it on, Android blocks every app you did not select."
      },
      {
        "question": "Can Smart Firewall tell me when I install a new app?",
        "answer": "Yes. While protection is on, it can notify you when a new app can go online, so you can block it in one tap. In Settings > New apps you can also make new apps start blocked."
      }
    ]
  },
  {
    "title": "Free plan and Pro",
    "items": [
      {
        "question": "What does the Free plan include?",
        "answer": "Block up to 3 apps, with Firewall protection on for as long as you like. No ads, no time limit, no account."
      },
      {
        "question": "What does Pro add?",
        "answer": "Pro gives you no app limit, a PIN lock, sync of your Blocklist across your phones, Network rules to block an app only on Wi-Fi, only on mobile data or only while roaming and a Quick Settings tile to turn protection on or off. You can pay monthly, yearly or once for lifetime access."
      },
      {
        "question": "Is there a free trial?",
        "answer": "Yes. Everyone gets every Pro feature free for 7 days from the first time they open the app. No payment details are needed and nothing is charged. After that you move to the Free plan unless you buy Pro. Your Blocklist is kept."
      },
      {
        "question": "What does Paused mean next to an app?",
        "answer": "On the Free plan, apps beyond the first 3 you selected are saved but not blocked. They read Paused until you upgrade to Pro or remove other apps."
      },
      {
        "question": "Can I block an app only on Wi-Fi or only on mobile data?",
        "answer": "Yes, with Pro Network rules. Tap the chip next to a selected app and choose Both networks, Wi-Fi only or Mobile data only. Mobile data means a cellular network; every other network counts as Wi-Fi. When nothing needs blocking on the current network, protection stays on and blocks again when you switch. On the Free plan every app is blocked on both."
      },
      {
        "question": "Can I block an app only while roaming?",
        "answer": "Yes, with Pro Network rules. Choose Only while roaming and the app is blocked on mobile data abroad, but works at home and on Wi-Fi. Mobile data only already includes roaming."
      },
      {
        "question": "How does the PIN lock work?",
        "answer": "With a PIN set, Smart Firewall asks for it before protection turns off, before a blocked app is allowed again or blocked on fewer networks, and before you change the PIN or turn sync off. Adding apps and turning protection on never need it. The PIN is stored only on your phone, as a salted hash, and is left out of backups and sync."
      },
      {
        "question": "Can the PIN stop someone uninstalling the app?",
        "answer": "No. The PIN stops changes inside Smart Firewall. It can't stop someone from uninstalling the app or switching off the VPN in Android settings."
      },
      {
        "question": "I forgot my PIN. What now?",
        "answer": "There is no account to recover it. Clear Smart Firewall's storage in Android Settings > Apps. That also clears your list of blocked apps on this phone."
      },
      {
        "question": "How does sync work, and where is my list kept?",
        "answer": "Turn on sync in Pro settings and choose your Google account. Your Blocklist and its Network rules are kept in a hidden app folder in your own Google Drive, which only Smart Firewall can read. We have no server and cannot see it. Your PIN, your plan and whether protection is on are not synced."
      },
      {
        "question": "How do I delete my synced data?",
        "answer": "Turn sync off in Pro settings, then remove Smart Firewall's access in your Google Account settings, or delete its hidden app data in Google Drive settings, under Manage apps. Your list stays on your phone either way."
      },
      {
        "question": "How do I get Pro on a new phone?",
        "answer": "Sign in to Google Play with the same Google account, open Smart Firewall, tap the plan badge and tap Restore purchases."
      },
      {
        "question": "How do I cancel my subscription?",
        "answer": "In the Play Store, open your profile, then Payments & subscriptions > Subscriptions, and cancel Smart Firewall Pro. Pro stays on until the end of the period you paid for."
      },
      {
        "question": "Can I get a refund?",
        "answer": "Refunds are handled by Google Play under its refund policy. You can request one from your Google Play order history. If that doesn't work, email us."
      }
    ]
  }
];

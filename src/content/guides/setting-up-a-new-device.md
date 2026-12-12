---
# Steps checked against the full setup pages of Apple, Google and Microsoft on 12 December 2026. Two points are still open and marked with a TODO in the body.
# lastChecked is left out until the owner has read these steps against the sources.
title: Setting up a new phone, tablet or computer
shortTitle: Setting up a new device
group: something-new
forWho: For anyone with a new phone, tablet or computer, especially if it's their first.
summary: Setup asks a lot of questions. Sign in with your own account, create a screen lock, and choose the privacy answers that share the least. Take one question at a time.
timeEstimate: About 30 minutes
mostImportantStep: "During setup, create a screen lock, such as a PIN, password or fingerprint. Without one, anyone who picks up the device can open it."
steps:
  - heading: Before you start
    items:
      - id: gather-accounts
        label: Find the username and password for your Apple Account, Google Account or Microsoft account.
      - id: check-recovery
        label: Check you can still reach the phone number and email address linked to that account.
        note: These are your recovery contacts. You need them if you forget your password.
  - heading: iPhone or iPad
    items:
      - id: apple-face-id
        label: Follow the onscreen instructions to set up Face ID or Touch ID.
      - id: apple-passcode
        label: Set a passcode when asked. The default is six digits. To choose a four-digit or custom passcode, tap Passcode Options.
        note: You need a passcode to use Face ID, Touch ID and Apple Pay.
      - id: apple-skipped-face-id
        label: If you skipped Face ID, open Settings, tap Face ID & Passcode, then tap Set up Face ID.
      - id: apple-signin
        label: Sign in with your Apple Account.
        note: If you forget the password, tap Forgot password or don't have an Apple Account? during sign-in.
      - id: apple-restore
        label: Choose how to restore or transfer your data. You can use an iCloud backup, a computer backup or data from an Android device.
        note: If you have no backup or old device, choose Don't Transfer Anything.
      - id: apple-updates
        label: Allow iOS or iPadOS to update automatically when setup asks.
  - heading: Android phone or tablet
    items:
      - id: android-google-account
        label: Add your Google Account and sign in.
      - id: android-screen-lock
        label: Create a screen lock. Go to Settings, tap Security and privacy, then tap Screen lock, and choose a PIN, pattern or password.
        note: Use a PIN, pattern or password, not a swipe or Smart Lock, to protect your backed-up data. A PIN of six or more digits is recommended.
      - id: android-account-recovery
        label: Set up account recovery. Open Settings, tap your Google profile photo, tap Manage your Google Account, tap Security, then tap Recovery phone number.
        note: If you forget your password, your recovery options help you get back into your account.
      - id: android-restore
        label: If you want your old things, restore your previous backup from your Google Account.
        note: The fastest way to move apps, messages, call history and settings is to back up the old phone first.
  - heading: Windows PC
    items:
      - id: windows-pin
        label: Set up a PIN for signing in. If setup doesn't ask for one, go to Settings, then Accounts, then Sign-in options, and select PIN (Windows Hello), then Set up.
        note: If you forget a Microsoft account PIN, select I forgot my PIN on the sign-in screen.
      - id: windows-hello
        label: Turn on Windows Hello with your face or fingerprint, if your PC has the right hardware.
        note: Set it up in the same Sign-in options screen.
  - heading: Privacy and updates, on any device
    items:
      - id: privacy-questions
        label: Read each privacy question during setup and choose the answer that shares less.
        note: Some screens ask whether to share data with the maker or with app developers. You can change most of these later in Settings.
      - id: updates-on
        label: Leave software updates switched on.
tip: Write your screen lock on paper and keep it somewhere safe, away from the device. If you forget it, you may be locked out.
wordsToKnow:
  - screen-lock
  - analytics
  - recovery-contact
  - software-update
askForHelp: Ask for help if setup asks you to make a new account and you think you already have one. Ask someone you trust, or a local library or digital skills group, before you make a second account.
sources:
  - title: "Apple: Set up your iPhone or iPad"
    url: "https://support.apple.com/en-gb/105132"
  - title: "Apple: Set up Face ID on iPhone, in the iPhone User Guide"
    url: "https://support.apple.com/en-by/guide/iphone/iph6d162927a/ios"
  - title: "Google: Complete your Android setup"
    url: "https://support.google.com/android/answer/12759980?hl=en-GB"
  - title: "Google: Back up your data"
    url: "https://support.google.com/android/answer/12760783?hl=en-GB"
  - title: "Microsoft: Configure Windows Hello"
    url: "https://support.microsoft.com/help/4463210"
  - title: "Microsoft: Change or reset your PIN in Windows"
    url: "https://support.microsoft.com/en-us/kb/4026196"
phrasings:
  - new phone
  - set up my new phone
  - first time using my iPad
  - got a new computer
  - new laptop setup
  - set up new Android
  - new PC sign in
  - screen lock on new phone
---

## Moving things from an old device

Once the new device is working, you can move your things from the old one. Before you erase the old device, read the guide on [selling or giving away an old phone or computer](/guides/selling-or-giving-away-an-old-device/).

<div class="todo_component"><p><strong>TODO</strong> Apple's setup page lists the privacy-related screens in its steps, but names no location, analytics or advert screen. Google's setup steps and the Microsoft pages checked do not list privacy screens. Check the privacy screens on each device against the current setup screens, then add the lastChecked date.</p></div>

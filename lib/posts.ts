export type Post = {
  slug: string; title: string; excerpt: string; category: string; date: string;
  read: string; image: string; accent: string; featured?: boolean;
  intro: string; sections: { heading: string; paragraphs: string[]; bullets?: string[] }[];
};

export const posts: Post[] = [
  {
    slug: "speed-up-a-slow-windows-pc",
    title: "How to Speed Up a Slow Windows PC: 9 Practical Fixes",
    excerpt: "A clear, safe checklist for finding what is slowing your computer down — without installing random cleaner apps.",
    category: "Windows & PC", date: "December 5, 2026", read: "7 min read",
    image: "https://images.unsplash.com/photo-1587831990711-23ca6441447b?auto=format&fit=crop&w=1200&q=85",
    accent: "mint", featured: true,
    intro: "A Windows computer can feel slow for several different reasons: too many startup apps, low storage, background processes, outdated software, or hardware limits. Work through these checks in order and test your PC after each major change.",
    sections: [
      { heading: "1. Check what is using your resources", paragraphs: ["Press Ctrl + Shift + Esc to open Task Manager. On the Processes tab, review CPU, Memory, and Disk usage. Sort by a column to see which apps are consuming the most resources.", "Do not end unfamiliar system processes. If an app you recognize is using a lot of resources and you are not using it, close it normally first."] },
      { heading: "2. Disable unnecessary startup apps", paragraphs: ["In Task Manager, open Startup apps. Disable programs you do not need immediately after signing in, such as optional launchers or update helpers. Keep security software and hardware utilities you rely on enabled."] },
      { heading: "3. Free up storage safely", paragraphs: ["Open Settings → System → Storage and review Temporary files. Read the categories before deleting anything; avoid selecting Downloads if it contains files you still need.", "Try to keep some free space on the system drive so Windows and applications can work comfortably."], bullets: ["Empty the Recycle Bin after checking it.", "Uninstall apps you no longer use.", "Move large personal videos or archives to a drive you trust."] },
      { heading: "4. Install Windows and driver updates", paragraphs: ["Open Settings → Windows Update and install appropriate updates. For graphics and chipset drivers, use Windows Update or the PC manufacturer's official support page. Avoid third-party driver-updater utilities."] },
      { heading: "5. Scan for unwanted software", paragraphs: ["Run a full scan with Windows Security. If you suspect a specific file, scan it before opening it. Do not download cracked software or unknown 'PC booster' tools."] },
      { heading: "6. Check the result", paragraphs: ["Restart your computer and repeat the Task Manager check. If the PC remains slow, the cause may be limited RAM, an aging hard drive, overheating, or a failing component. Back up important files before troubleshooting hardware."] }
    ]
  },
  {
    slug: "useful-free-ai-tools-for-students",
    title: "Useful Free AI Tools for Students: What Each One Can Actually Do",
    excerpt: "A practical guide to research, writing support, study planning, and note organization — with responsible-use tips.",
    category: "AI & Software", date: "December 4, 2026", read: "6 min read",
    image: "https://images.unsplash.com/photo-1456324504439-367cee3b3c32?auto=format&fit=crop&w=1200&q=85",
    accent: "blue",
    intro: "AI tools can help students organize ideas, understand difficult topics, and plan study sessions. They are not a replacement for learning or checking facts. Free plans and limits change, so always confirm current terms on each provider's website.",
    sections: [
      { heading: "Start with the task, not the tool", paragraphs: ["For a difficult concept, ask for a plain-language explanation and then request a worked example. For revision, ask for practice questions and answer them before viewing the solutions."] },
      { heading: "Use AI for structure and feedback", paragraphs: ["A writing assistant can help you outline an assignment, identify unclear sentences, or suggest questions to research. Keep your own argument and verify every factual claim with reliable sources."] },
      { heading: "Protect your information", paragraphs: ["Do not upload private documents, passwords, student records, or another person's personal information to a tool unless you understand its data controls and have permission."] },
      { heading: "A simple study workflow", paragraphs: ["Turn lecture headings into questions, attempt answers from memory, use an AI assistant to explain gaps, and finish by checking the original textbook or course material. This keeps you actively involved in the learning process."], bullets: ["Make a topic checklist.", "Create short practice quizzes.", "Ask for explanations at different difficulty levels.", "Verify dates, formulas, and citations independently."] }
    ]
  },
  {
    slug: "android-phone-storage-full",
    title: "Android Storage Full? How to Find and Clear Space Safely",
    excerpt: "Identify large files, app caches, downloads, and duplicate media without deleting important data by mistake.",
    category: "Android", date: "December 3, 2026", read: "5 min read",
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=1200&q=85",
    accent: "orange",
    intro: "When an Android phone reports low storage, the safest first step is to see what is taking up space. Menu names vary by manufacturer and Android version, but the same general checks apply.",
    sections: [
      { heading: "Review storage categories", paragraphs: ["Open Settings and search for Storage. Check the space used by apps, images, videos, downloads, and system files. This helps you target the largest categories first."] },
      { heading: "Check large videos and downloads", paragraphs: ["Review your Downloads folder and messaging-app media. Back up anything important before deleting it. Remember that removing a local file may not remove copies saved elsewhere."] },
      { heading: "Clear app cache carefully", paragraphs: ["Open an app's storage settings and look for Clear cache. Avoid Clear storage or Clear data unless you understand that it may sign you out or remove locally stored app information."] },
      { heading: "Use built-in cleanup suggestions", paragraphs: ["If your phone offers a storage manager, review its suggestions rather than accepting every deletion automatically. Confirm each item before removing it."] }
    ]
  },
  {
    slug: "make-your-browser-faster",
    title: "Make Your Browser Faster: 7 Settings Worth Checking",
    excerpt: "A lightweight browser tune-up covering extensions, tabs, updates, cache, and background activity.",
    category: "How-To Guides", date: "December 2, 2026", read: "5 min read",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=85",
    accent: "purple",
    intro: "A browser that takes too long to open pages may be affected by extensions, memory pressure, outdated software, or a weak connection. These checks can help isolate the cause.",
    sections: [
      { heading: "Review extensions", paragraphs: ["Open your browser's extensions page and disable extensions you do not recognize or no longer use. Remove anything you did not intentionally install."] },
      { heading: "Reduce tab and memory pressure", paragraphs: ["Close tabs you no longer need and use built-in memory-saving features if available. A large number of active tabs can compete for system memory."] },
      { heading: "Update and restart", paragraphs: ["Install browser updates from its built-in About page, then restart it. Updates can include performance and security fixes."] },
      { heading: "Test the connection separately", paragraphs: ["Compare the same website in another browser or on another network. If every browser is slow, the issue may be your connection rather than the browser itself."] }
    ]
  },
  {
    slug: "password-manager-basics",
    title: "Password Manager Basics: A Safer Way to Manage Logins",
    excerpt: "Understand how password managers work, what to check before choosing one, and how to start safely.",
    category: "Digital Safety", date: "November 30, 2026", read: "6 min read",
    image: "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?auto=format&fit=crop&w=1200&q=85",
    accent: "mint",
    intro: "A password manager stores login credentials in an encrypted vault protected by a master password or another supported sign-in method. It can make unique passwords easier to use across websites.",
    sections: [
      { heading: "Choose carefully", paragraphs: ["Review the provider's security documentation, independent audits where available, recovery process, supported devices, and export options. No product should be trusted solely because of its marketing claims."] },
      { heading: "Create a strong master password", paragraphs: ["Use a long, unique passphrase that you do not reuse anywhere else. Enable multi-factor authentication when the provider supports it."] },
      { heading: "Turn on unique passwords", paragraphs: ["Generate a different password for each account. This reduces the risk that one breached website password can unlock other accounts."] },
      { heading: "Keep recovery options current", paragraphs: ["Understand how account recovery works and store recovery codes somewhere secure and separate from your everyday device."] }
    ]
  },
  {
    slug: "organize-digital-files",
    title: "How to Organize Digital Files: A Simple Folder System",
    excerpt: "Build a folder structure that makes documents, projects, downloads, and backups easier to find.",
    category: "Productivity", date: "November 28, 2026", read: "4 min read",
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=85",
    accent: "blue",
    intro: "A consistent folder structure saves time because you do not have to invent a new place for every file. Start with a small number of top-level folders and use predictable names.",
    sections: [
      { heading: "Create a few top-level folders", paragraphs: ["A practical starting point is Work, Personal, Learning, Finance, and Archive. Adjust the names to fit your actual needs rather than creating dozens of folders at once."] },
      { heading: "Use dates and clear filenames", paragraphs: ["For documents that change over time, include a date in YYYY-MM-DD format. Add a short subject and version only when it helps distinguish files."] },
      { heading: "Separate active work from archives", paragraphs: ["Keep current projects easy to reach and move completed material into an archive folder. Do not delete files simply because a project is finished."] },
      { heading: "Back up important files", paragraphs: ["Keep at least one separate backup of important files and periodically check that you can restore them. A synced folder is useful, but synchronization alone is not always a complete backup."] }
    ]
  }
];

export const categories = ["All", "AI & Software", "Windows & PC", "Android", "How-To Guides", "Digital Safety", "Productivity"];

import { LearningStep } from './types';

export const VPN_STEPS: LearningStep[] = [
  {
    id: 1,
    title: {
      en: "Receive Activation Email",
      ar: "استلام بريد التفعيل"
    },
    description: {
      en: "Check your inbox for the MFA activation email.",
      ar: "تحقق من بريدك الوارد بحثًا عن بريد تفعيل المصادقة (MFA)."
    },
    image: "/assets/images/step 1.png",
    fallbackImage: "https://images.unsplash.com/photo-1557200134-90327ee9fafa?auto=format&fit=crop&w=800&q=80",
    longDescription: {
      en: "You will receive an email from AsiaCell-FAC (MFA@Asiacell.com). This email is crucial as it contains your unique QR Code and Activation Code. Open the email and keep it ready on your computer screen or another device for the next steps.",
      ar: "ستتلقى بريدًا إلكترونيًا من AsiaCell-FAC (MFA@Asiacell.com). هذا البريد مهم جدًا لأنه يحتوي على رمز QR الفريد ورمز التفعيل الخاص بك. افتح البريد واتركه جاهزًا على شاشة الكمبيوتر أو جهاز آخر للخطوات القادمة."
    }
  },
  {
    id: 2,
    title: {
      en: "Install FortiToken App",
      ar: "تثبيت تطبيق FortiToken"
    },
    description: {
      en: "Download the app on your mobile phone.",
      ar: "قم بتحميل التطبيق على هاتفك المحمول."
    },
    image: "/assets/images/step 2.png",
    fallbackImage: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=800&q=80",
    longDescription: {
      en: "Go to the App Store (iPhone) or Google Play Store (Android) and search for 'FortiToken Mobile'. Install the application and open it once the download is complete. This app will act as your digital security key.",
      ar: "اذهب إلى متجر التطبيقات (iPhone) أو متجر Google Play (Android) وابحث عن 'FortiToken Mobile'. قم بتثبيت التطبيق وافتحه بمجرد اكتمال التحميل. سيعمل هذا التطبيق كمفتاح أمان رقمي خاص بك."
    },
    links: {
      en: [
        { label: "Download for iPhone", url: "https://apps.apple.com/us/app/fortitoken-mobile/id500007723" },
        { label: "Download for Android", url: "https://play.google.com/store/apps/details?id=com.fortinet.android.ftm&hl=en_US" }
      ],
      ar: [
        { label: "تحميل للايفون", url: "https://apps.apple.com/us/app/fortitoken-mobile/id500007723" },
        { label: "تحميل للاندرويد", url: "https://play.google.com/store/apps/details?id=com.fortinet.android.ftm&hl=en_US" }
      ]
    }
  },
  {
    id: 3,
    title: {
      en: "Activate Your Token",
      ar: "تفعيل الرمز الخاص بك"
    },
    description: {
      en: "Scan the QR code to link your account.",
      ar: "امسح رمز QR لربط حسابك."
    },
    image: "/assets/images/step 3.png",
    fallbackImage: "https://images.unsplash.com/photo-1595079676339-1534801ad6cf?auto=format&fit=crop&w=800&q=80",
    longDescription: {
      en: "1. Open the FortiToken app.\n2. Select 'Scan Barcode'.\n3. Use your phone camera to scan the QR Code from the AsiaCell email.\n4. Your token will activate automatically and start showing 6-digit codes.",
      ar: "1. افتح تطبيق FortiToken.\n2. اختر خيار 'مسح الباركود' (Scan Barcode).\n3. استخدم كاميرا الهاتف لمسح رمز QR الموجود في بريد AsiaCell.\n4. سيتم تفعيل الرمز تلقائيًا وسيبدأ في إظهار رموز مكونة من 6 أرقام."
    }
  },
  {
    id: 4,
    title: {
      en: "Connect to VPN Portal",
      ar: "الاتصال ببوابة VPN"
    },
    description: {
      en: "Open GlobalProtect on your computer.",
      ar: "افتح تطبيق GlobalProtect على جهاز الكمبيوتر."
    },
    image: "/assets/images/step 4.png",
    fallbackImage: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=800&q=80",
    longDescription: {
      en: "1. Open the GlobalProtect application on your PC/Laptop.\n2. In the portal field, enter: vpn.asiacell.com\n3. Click the 'Connect' button to initiate the secure handshake.",
      ar: "1. افتح تطبيق GlobalProtect على جهاز الكمبيوتر الخاص بك.\n2. في حقل البوابة (Portal)، أدخل: vpn.asiacell.com\n3. انقر على زر 'اتصال' (Connect) لبدء عملية الاتصال الآمن."
    }
  },
  {
    id: 5,
    title: {
      en: "Login Credentials",
      ar: "بيانات تسجيل الدخول"
    },
    description: {
      en: "Enter your username and password.",
      ar: "أدخل اسم المستخدم وكلمة المرور."
    },
    image: "/assets/images/step 5.png",
    fallbackImage: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80",
    longDescription: {
      en: "Enter your corporate credentials:\n• Username: Enter your ID without the @ symbol.\n• Password: Use the password you received via email.\nClick 'Sign In' to proceed to the final verification step.",
      ar: "أدخل بيانات الاعتماد المؤسسية الخاصة بك:\n• اسم المستخدم: أدخل معرفك الخاص بدون رمز @.\n• كلمة المرور: استخدم كلمة المرور التي تلقيتها عبر البريد الإلكتروني.\nانقر على 'تسجيل الدخول' للمتابعة إلى خطوة التحقق النهائية."
    }
  },
  {
    id: 6,
    title: {
      en: "Approve on Mobile",
      ar: "الموافقة عبر الهاتف"
    },
    description: {
      en: "Finalize the connection on your phone.",
      ar: "أتمم عملية الاتصال عبر هاتفك."
    },
    image: "/assets/images/step 6.png",
    fallbackImage: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=800&q=80",
    longDescription: {
      en: "After signing in, a notification will appear on your mobile phone. Open the notification and press 'APPROVE'. Once approved, your VPN connection will be established successfully, and you can access internal resources.",
      ar: "بعد تسجيل الدخول، سيظهر إشعار على هاتفك المحمول. افتح الإشعار واضغط على 'موافقة' (APPROVE). بمجرد الموافقة، سيتم إنشاء اتصال VPN الخاص بك بنجاح، ويمكنك الوصول إلى الموارد الداخلية."
    }
  }
];
